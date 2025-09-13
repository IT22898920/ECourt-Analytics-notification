import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  caseNumber: {
    type: String,
    trim: true,
    maxLength: [50, 'Case number cannot exceed 50 characters']
  },
  clientName: {
    type: String,
    required: [true, 'Client name is required'],
    trim: true,
    maxLength: [100, 'Client name cannot exceed 100 characters']
  },
  reviewerName: {
    type: String,
    required: [true, 'Reviewer name is required'],
    trim: true,
    maxLength: [100, 'Reviewer name cannot exceed 100 characters']
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5'],
    validate: {
      validator: function(value) {
        return Number.isInteger(value);
      },
      message: 'Rating must be a whole number'
    }
  },
  reviewText: {
    type: String,
    required: [true, 'Review text is required'],
    trim: true,
    minLength: [10, 'Review text must be at least 10 characters'],
    maxLength: [2000, 'Review text cannot exceed 2000 characters']
  },
  category: {
    type: String,
    enum: {
      values: ['service', 'communication', 'efficiency', 'outcome', 'overall'],
      message: 'Category must be one of: service, communication, efficiency, outcome, overall'
    },
    required: [true, 'Category is required'],
    default: 'service'
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'approved', 'rejected'],
      message: 'Status must be one of: pending, approved, rejected'
    },
    default: 'pending'
  },
  moderatorNotes: {
    type: String,
    trim: true,
    maxLength: [500, 'Moderator notes cannot exceed 500 characters']
  },
  helpful: {
    type: Number,
    default: 0,
    min: [0, 'Helpful count cannot be negative']
  },
  notHelpful: {
    type: Number,
    default: 0,
    min: [0, 'Not helpful count cannot be negative']
  },
  tags: [{
    type: String,
    trim: true,
    maxLength: [30, 'Tag cannot exceed 30 characters']
  }],
  metadata: {
    userAgent: {
      type: String,
      trim: true
    },
    ipAddress: {
      type: String,
      trim: true
    },
    source: {
      type: String,
      enum: ['web', 'mobile', 'email', 'phone', 'in_person'],
      default: 'web'
    }
  }
}, {
  timestamps: true,
  toJSON: { 
    virtuals: true,
    transform: function(doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  },
  toObject: { virtuals: true }
});

// Indexes for better performance
reviewSchema.index({ rating: -1 });
reviewSchema.index({ category: 1 });
reviewSchema.index({ createdAt: -1 });
reviewSchema.index({ clientName: 1 });
reviewSchema.index({ caseNumber: 1 });
reviewSchema.index({ status: 1 });
reviewSchema.index({ isPublic: 1 });

// Compound indexes
reviewSchema.index({ category: 1, rating: -1 });
reviewSchema.index({ isPublic: 1, status: 1, createdAt: -1 });

// Virtual for average rating (useful for aggregations)
reviewSchema.virtual('ratingDisplay').get(function() {
  return `${this.rating}/5 stars`;
});

// Virtual for review age
reviewSchema.virtual('timeAgo').get(function() {
  const now = new Date();
  const diffMs = now - this.createdAt;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  
  return this.createdAt.toLocaleDateString();
});

// Static method to get review statistics
reviewSchema.statics.getStatistics = async function() {
  const pipeline = [
    {
      $group: {
        _id: null,
        totalReviews: { $sum: 1 },
        averageRating: { $avg: '$rating' },
        ratingDistribution: {
          $push: '$rating'
        }
      }
    },
    {
      $project: {
        _id: 0,
        totalReviews: 1,
        averageRating: { $round: ['$averageRating', 2] },
        ratingDistribution: 1
      }
    }
  ];

  const categoryStats = await this.aggregate([
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        averageRating: { $avg: '$rating' }
      }
    },
    {
      $sort: { count: -1 }
    }
  ]);

  const ratingStats = await this.aggregate([
    {
      $group: {
        _id: '$rating',
        count: { $sum: 1 }
      }
    },
    {
      $sort: { _id: 1 }
    }
  ]);

  const [generalStats] = await this.aggregate(pipeline);

  return {
    general: generalStats || { totalReviews: 0, averageRating: 0 },
    byCategory: categoryStats,
    byRating: ratingStats
  };
};

// Instance method to update helpfulness
reviewSchema.methods.updateHelpfulness = function(isHelpful) {
  if (isHelpful) {
    this.helpful += 1;
  } else {
    this.notHelpful += 1;
  }
  return this.save();
};

// Pre-save middleware to handle tags
reviewSchema.pre('save', function(next) {
  // Auto-generate tags based on rating and category
  if (this.isNew || this.isModified('rating') || this.isModified('category')) {
    this.tags = this.tags || [];
    
    // Add rating-based tags
    if (this.rating >= 4) {
      if (!this.tags.includes('positive')) this.tags.push('positive');
    } else if (this.rating <= 2) {
      if (!this.tags.includes('negative')) this.tags.push('negative');
    } else {
      if (!this.tags.includes('neutral')) this.tags.push('neutral');
    }
    
    // Add category-based tags
    if (!this.tags.includes(this.category)) {
      this.tags.push(this.category);
    }
  }
  
  next();
});

// Pre-remove middleware for cleanup
reviewSchema.pre('remove', function(next) {
  // Add any cleanup logic here if needed
  console.log(`Removing review ${this._id} for client ${this.clientName}`);
  next();
});

export default mongoose.model('Review', reviewSchema);