# 💰 Expense Tracker

A comprehensive and responsive expense tracking application built with React that helps users manage their finances with advanced features and optimized performance.

## ✨ Features

- **Add Expenses**: Create new expense entries with description, amount, category, and date
- **Expense Management**: View, filter, sort, and delete expenses
- **Category Tracking**: Organize expenses by predefined categories with icons
- **Financial Summary**: Real-time calculations of totals, averages, and highest expenses
- **Advanced Filtering**: Filter by category and sort by multiple criteria
- **Performance Optimized**: Uses useMemo and useCallback for optimal performance
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Focus Management**: Smart focus handling with useRef for better UX
- **Keyboard Shortcuts**: Quick actions with keyboard combinations
- **Mock API Integration**: Simulated API calls with loading states and error handling

## 🛠️ Technologies Used

- **React**: Frontend framework with functional components
- **useState**: State management for expenses, form data, filters, and UI states
- **useEffect**: Side effects for data fetching, keyboard shortcuts, and lifecycle management
- **useRef**: Direct DOM manipulation for input focus management
- **useMemo**: Performance optimization for expensive calculations and filtering
- **useCallback**: Memoized callbacks to prevent unnecessary re-renders
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **Mock API**: Simulated backend integration with async operations

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 📱 How to Use

### Adding Expenses
1. Fill in the expense form with:
   - **Description**: What the expense was for
   - **Amount**: Cost in dollars
   - **Category**: Select from predefined categories
   - **Date**: When the expense occurred
2. Click "Add Expense" or press Enter to save

### Managing Expenses
- **View All**: See all expenses in a clean, organized list
- **Filter**: Use category dropdown to filter by specific categories
- **Sort**: Sort by date, amount, category, or description
- **Delete**: Click the 🗑️ icon to remove an expense
- **Refresh**: Click refresh button or use Ctrl+R to reload data

### Keyboard Shortcuts
- **Ctrl+N**: Focus on new expense description field
- **Ctrl+R**: Refresh expense data

### Financial Insights
- **Total Expenses**: Sum of all filtered expenses
- **Average Transaction**: Average expense amount
- **Highest Expense**: Largest single expense
- **Category Breakdown**: Expenses grouped by category

## 🎯 React Hooks Implementation

### useState Usage:
- **expenses**: Array of expense objects
- **formData**: Form input state management
- **filter**: Current category filter
- **sortBy**: Current sorting criteria
- **loading**: Loading state for API calls
- **error**: Error state management

### useEffect Usage:
- **Data Fetching**: Load expenses on component mount
- **Keyboard Shortcuts**: Global keyboard event listeners
- **Cleanup**: Proper event listener cleanup

### useRef Usage:
- **descriptionRef**: Focus management for description input
- **amountRef**: Focus management for amount input
- **categoryRef**: Focus management for category select

### useMemo Usage:
- **filteredAndSortedExpenses**: Optimized expense filtering and sorting
- **totalExpenses**: Memoized total calculation
- **expensesByCategory**: Optimized category grouping

### useCallback Usage:
- **fetchExpenses**: Memoized API call function
- **handleInputChange**: Optimized form input handler
- **handleAddExpense**: Memoized expense addition
- **handleDeleteExpense**: Optimized expense deletion

## 📂 Project Structure

```
expense-tracker/
├── public/
├── src/
│   ├── App.js          # Main component with all functionality
│   ├── App.css         # Comprehensive styling
│   └── index.js        # Entry point
├── package.json
└── README.md
```

## 🎨 Features Implemented

### Core Functionality:
- ✅ Add new expenses with validation
- ✅ Delete expenses with confirmation
- ✅ Real-time expense filtering by category
- ✅ Multi-criteria sorting (date, amount, category, description)
- ✅ Financial summary calculations
- ✅ Category-based expense breakdown

### Performance Optimizations:
- ✅ useMemo for expensive calculations
- ✅ useCallback for event handlers
- ✅ Optimized re-rendering prevention
- ✅ Efficient state updates

### User Experience:
- ✅ Focus management with useRef
- ✅ Keyboard shortcuts
- ✅ Loading states and error handling
- ✅ Responsive design
- ✅ Intuitive form validation
- ✅ Visual feedback and animations

### Mock API Integration:
- ✅ Simulated data fetching with useEffect
- ✅ Loading states during API calls
- ✅ Error handling for failed requests
- ✅ Async operations with proper state management

## 💡 Learning Objectives Achieved

- ✅ **useState**: Complex state management with multiple state variables
- ✅ **useEffect**: Side effects, data fetching, and event listeners
- ✅ **useRef**: DOM manipulation and focus management
- ✅ **useMemo**: Performance optimization for calculations
- ✅ **useCallback**: Memoized callbacks for performance
- ✅ **Form Handling**: Controlled components and validation
- ✅ **API Integration**: Mock API calls with proper error handling
- ✅ **Responsive Design**: Mobile-first CSS approach

## 🎨 UI/UX Features

### Visual Design:
- Modern gradient backgrounds
- Card-based layout system
- Smooth hover animations
- Color-coded categories with icons
- Clean typography and spacing

### Interactive Elements:
- Hover effects on cards and buttons
- Loading spinners for async operations
- Error messages with dismiss functionality
- Responsive grid layouts
- Touch-friendly mobile interface

### Accessibility:
- Proper form labels and structure
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader friendly

## 📊 Data Structure

### Expense Object:
```javascript
{
  id: number,
  description: string,
  amount: number,
  category: string,
  date: string (YYYY-MM-DD)
}
```

### Categories Available:
- 🍽️ Food & Dining
- 🚗 Transportation
- 🛍️ Shopping
- 🎬 Entertainment
- 💡 Bills & Utilities
- 🏥 Healthcare
- 📚 Education
- ✈️ Travel
- 📦 Other

## 🚀 Available Scripts

- `npm start`: Runs the app in development mode
- `npm test`: Launches the test runner
- `npm run build`: Builds the app for production
- `npm run eject`: Ejects from Create React App

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (Full layout with all features)
- **Tablet**: 768px - 1199px (Adapted grid layouts)
- **Mobile**: 320px - 767px (Stacked layout, touch-optimized)

## 🔮 Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication and profiles
- [ ] Budget setting and tracking
- [ ] Expense categories customization
- [ ] Data export (CSV, PDF)
- [ ] Charts and analytics
- [ ] Recurring expense templates
- [ ] Receipt photo uploads
- [ ] Multi-currency support
- [ ] Expense sharing and splitting

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Create React App](https://create-react-app.dev/) for project setup
- React team for excellent hooks API
- Community for best practices and patterns