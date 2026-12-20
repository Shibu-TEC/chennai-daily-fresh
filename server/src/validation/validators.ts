/**
 * Reusable validation chains for express-validator
 * PHASE 2: Input Validation System
 */

import { body, query, param } from 'express-validator';

// ── Common validators ──
export const nameValidator = body('name')
  .trim()
  .isLength({ min: 1, max: 100 })
  .withMessage('Name must be between 1 and 100 characters')
  .escape()
  .notEmpty()
  .withMessage('Name is required');

export const firstNameValidator = body('first_name')
  .trim()
  .isLength({ min: 1, max: 100 })
  .withMessage('First name must be between 1 and 100 characters')
  .escape()
  .notEmpty()
  .withMessage('First name is required');

export const lastNameValidator = body('last_name')
  .optional()
  .trim()
  .isLength({ min: 1, max: 100 })
  .withMessage('Last name must be between 1 and 100 characters')
  .escape();

export const emailValidator = body('email')
  .trim()
  .isEmail()
  .withMessage('Invalid email format')
  .normalizeEmail()
  .notEmpty()
  .withMessage('Email is required');

export const phoneValidator = body('phone')
  .trim()
  .matches(/^[\d\s\+\-\(\)]+$/)
  .withMessage('Invalid phone format')
  .isLength({ min: 10, max: 15 })
  .withMessage('Phone must be between 10 and 15 characters')
  .notEmpty()
  .withMessage('Phone is required');

export const optionalPhoneValidator = body('phone')
  .optional()
  .trim()
  .matches(/^[\d\s\+\-\(\)]+$/)
  .withMessage('Invalid phone format')
  .isLength({ min: 10, max: 15 })
  .withMessage('Phone must be between 10 and 15 characters');

export const passwordValidator = body('password')
  .isLength({ min: 12 })
  .withMessage('Password must be at least 12 characters')
  .matches(/[A-Z]/)
  .withMessage('Password must contain at least one uppercase letter')
  .matches(/[a-z]/)
  .withMessage('Password must contain at least one lowercase letter')
  .matches(/\d/)
  .withMessage('Password must contain at least one number')
  .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)
  .withMessage('Password must contain at least one special character');

export const confirmPasswordValidator = body('confirmPassword')
  .custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Passwords do not match');
    }
    return true;
  });

// ── Product validators ──
export const productNameValidator = body('name')
  .trim()
  .isLength({ min: 2, max: 200 })
  .withMessage('Product name must be between 2 and 200 characters')
  .escape()
  .notEmpty()
  .withMessage('Product name is required');

export const productDescriptionValidator = body('description')
  .optional()
  .trim()
  .isLength({ max: 2000 })
  .withMessage('Description must not exceed 2000 characters')
  .escape();

export const priceValidator = body('price')
  .isFloat({ min: 0.01, max: 999999.99 })
  .withMessage('Price must be a valid amount between 0.01 and 999999.99');

export const quantityValidator = body('quantity')
  .isFloat({ min: 0, max: 100000 })
  .withMessage('Quantity must be between 0 and 100000');

export const stockValidator = body('stock_kg')
  .isFloat({ min: 0, max: 100000 })
  .withMessage('Stock must be between 0 and 100000 kg');

export const categoryValidator = body('category_id')
  .isInt({ min: 1 })
  .withMessage('Valid category required');

export const skuValidator = body('sku')
  .optional()
  .trim()
  .isLength({ min: 2, max: 50 })
  .withMessage('SKU must be between 2 and 50 characters')
  .escape();

// ── Order validators ──
export const orderStatusValidator = body('status')
  .trim()
  .isIn(['pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'])
  .withMessage('Invalid order status');

export const paymentStatusValidator = body('payment_status')
  .trim()
  .isIn(['pending', 'paid', 'failed', 'refunded'])
  .withMessage('Invalid payment status');

export const paymentMethodValidator = body('payment_method')
  .trim()
  .isIn(['upi', 'card', 'netbanking', 'wallet', 'cash'])
  .withMessage('Invalid payment method');

export const orderItemsValidator = body('items')
  .isArray({ min: 1 })
  .withMessage('At least one item is required in the order')
  .custom((items) => {
    if (!Array.isArray(items)) return false;
    return items.every(item => item.product_id && item.quantity && item.price);
  })
  .withMessage('Each item must have product_id, quantity, and price');

export const deliveryAddressValidator = body('delivery_address')
  .trim()
  .isLength({ min: 5, max: 500 })
  .withMessage('Delivery address must be between 5 and 500 characters')
  .escape()
  .notEmpty()
  .withMessage('Delivery address is required');

export const deliveryPincodeValidator = body('delivery_pincode')
  .trim()
  .matches(/^\d{5,10}$/)
  .withMessage('Delivery pincode must be between 5 and 10 digits');

// ── Account/Vendor validators ──
export const businessNameValidator = body('business_name')
  .trim()
  .isLength({ min: 2, max: 150 })
  .withMessage('Business name must be between 2 and 150 characters')
  .escape()
  .notEmpty()
  .withMessage('Business name is required');

export const businessTypeValidator = body('business_type')
  .optional()
  .trim()
  .isIn(['farmer', 'producer', 'retailer', 'distributor', 'supplier', 'other'])
  .withMessage('Invalid business type');

export const bankAccountValidator = body('bank_account')
  .optional()
  .trim()
  .matches(/^\d{9,18}$/)
  .withMessage('Bank account must be between 9 and 18 digits');

export const ifscValidator = body('ifsc')
  .optional()
  .trim()
  .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/)
  .withMessage('Invalid IFSC code format');

export const addressValidator = body('address')
  .trim()
  .isLength({ min: 5, max: 300 })
  .withMessage('Address must be between 5 and 300 characters')
  .escape()
  .notEmpty()
  .withMessage('Address is required');

export const cityValidator = body('city')
  .trim()
  .isLength({ min: 2, max: 50 })
  .withMessage('City must be between 2 and 50 characters')
  .escape();

export const stateValidator = body('state')
  .trim()
  .isLength({ min: 2, max: 50 })
  .withMessage('State must be between 2 and 50 characters')
  .escape();

export const pincodeValidator = body('pincode')
  .trim()
  .matches(/^\d{5,10}$/)
  .withMessage('Pincode must be between 5 and 10 digits');

// ── Review/Rating validators ──
export const ratingValidator = body('rating')
  .isInt({ min: 1, max: 5 })
  .withMessage('Rating must be between 1 and 5');

export const reviewValidator = body('review')
  .trim()
  .isLength({ min: 10, max: 1000 })
  .withMessage('Review must be between 10 and 1000 characters')
  .escape();

// ── Notification/Message validators ──
export const messageValidator = body('message')
  .trim()
  .isLength({ min: 1, max: 1000 })
  .withMessage('Message must be between 1 and 1000 characters')
  .escape()
  .notEmpty()
  .withMessage('Message is required');

export const titleValidator = body('title')
  .trim()
  .isLength({ min: 1, max: 200 })
  .withMessage('Title must be between 1 and 200 characters')
  .escape()
  .notEmpty()
  .withMessage('Title is required');

export const subjectValidator = body('subject')
  .trim()
  .isLength({ min: 1, max: 150 })
  .withMessage('Subject must be between 1 and 150 characters')
  .escape();

// ── Query/Param validators ──
export const pageValidator = query('page')
  .optional()
  .isInt({ min: 1 })
  .withMessage('Page must be a positive integer');

export const limitValidator = query('limit')
  .optional()
  .isInt({ min: 1, max: 100 })
  .withMessage('Limit must be between 1 and 100');

export const idParamValidator = param('id')
  .isInt({ min: 1 })
  .withMessage('ID must be a positive integer');

export const slugParamValidator = param('slug')
  .isSlug()
  .withMessage('Invalid slug format');

// ── Search/Filter validators ──
export const searchValidator = query('search')
  .optional()
  .trim()
  .isLength({ max: 200 })
  .withMessage('Search term must not exceed 200 characters')
  .escape();

export const sortValidator = query('sort')
  .optional()
  .isIn(['name', 'price', 'rating', 'created_at', '-name', '-price', '-rating', '-created_at'])
  .withMessage('Invalid sort parameter');

// ── Date validators ──
export const dateFromValidator = query('dateFrom')
  .optional()
  .isISO8601()
  .withMessage('dateFrom must be a valid ISO8601 date');

export const dateToValidator = query('dateTo')
  .optional()
  .isISO8601()
  .withMessage('dateTo must be a valid ISO8601 date');

// ── Preset validation chains for common operations ──
export const registerValidation = [
  firstNameValidator,
  emailValidator,
  phoneValidator,
  passwordValidator,
  confirmPasswordValidator,
];

export const loginValidation = [
  emailValidator,
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

export const createProductValidation = [
  productNameValidator,
  productDescriptionValidator,
  priceValidator,
  body('category_id').isInt({ min: 1 }).withMessage('Valid category required'),
  stockValidator,
  skuValidator,
];

export const updateProductValidation = [
  body('name').optional().trim().isLength({ min: 2, max: 200 }).escape(),
  body('description').optional().trim().isLength({ max: 2000 }).escape(),
  body('price').optional().isFloat({ min: 0.01, max: 999999.99 }),
  body('stock_kg').optional().isFloat({ min: 0, max: 100000 }),
  body('category_id').optional().isInt({ min: 1 }),
  body('sku').optional().trim().isLength({ min: 2, max: 50 }).escape(),
];

export const createOrderValidation = [
  orderItemsValidator,
  deliveryAddressValidator,
  deliveryPincodeValidator,
  paymentMethodValidator,
];

export const updateOrderValidation = [
  orderStatusValidator,
  paymentStatusValidator,
];

export const createReviewValidation = [
  body('product_id').isInt({ min: 1 }).withMessage('Valid product ID required'),
  ratingValidator,
  reviewValidator,
];

export const paginationValidation = [
  pageValidator,
  limitValidator,
];
