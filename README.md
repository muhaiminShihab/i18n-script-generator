# 🌍 i18n Script Generator

A modern, feature-rich web application for generating perfect JSON files for internationalization (i18n) with support for Japanese and English translations.

## ✨ Features

### 🎯 Core Functionality
- **Bilingual Support**: Generate JSON files for Japanese (🇯🇵) and English (🇺🇸) translations
- **Smart Key Generation**: Automatically creates clean, consistent i18n keys from English text
- **Real-time Preview**: See your translations mapped to keys before generating
- **Validation**: Ensures line count matches between languages

### 🎨 Modern UI/UX
- **Beautiful Design**: Modern gradient design with smooth animations
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Character Counters**: Real-time character counting for both languages
- **Loading States**: Visual feedback during processing
- **Success/Error Messages**: Clear feedback for all actions

### 📁 Export Options
- **Copy to Clipboard**: One-click copying with modern clipboard API
- **Download Files**: Download individual language JSON files
- **Sample Data**: Built-in sample translations to get started quickly

### ⌨️ Keyboard Shortcuts
- `Ctrl/Cmd + S`: Generate i18n JSON
- `Ctrl/Cmd + L`: Load sample data
- `Ctrl/Cmd + K`: Clear all data
- `Ctrl/Cmd + Enter`: Generate from textarea

## 🚀 Getting Started

1. **Open the Application**: Simply open `index.html` in your web browser
2. **Enter Translations**: 
   - Add Japanese text in the left textarea
   - Add English text in the right textarea
   - One line per translation
3. **Generate**: Click "Generate i18n JSON" or use `Ctrl+S`
4. **Export**: Copy to clipboard or download JSON files

## 📝 Usage Examples

### Input Format
```
Japanese:
こんにちは
お元気ですか
ありがとうございます

English:
Hello
How are you?
Thank you very much
```

### Generated Output
```json
{
  "i18n_hello": "こんにちは",
  "i18n_how_are_you": "お元気ですか",
  "i18n_thank_you_very_much": "ありがとうございます"
}
```

## 🔧 Key Generation Rules

The application automatically generates clean i18n keys following these rules:

1. **Lowercase**: All keys are converted to lowercase
2. **Special Characters**: Removes special characters except spaces
3. **Underscores**: Replaces spaces with underscores
4. **Cleanup**: Removes leading/trailing underscores and duplicates
5. **Length Limit**: Keys are limited to 50 characters
6. **Fallback**: Uses `translation_N` format if no valid key can be generated

## 📊 Features Breakdown

### Input Validation
- ✅ Ensures both languages have the same number of lines
- ✅ Validates that at least one language has content
- ✅ Handles empty lines gracefully

### Smart Key Generation
- ✅ Removes special characters and punctuation
- ✅ Converts to lowercase for consistency
- ✅ Replaces spaces with underscores
- ✅ Handles edge cases and empty text

### Export Options
- ✅ Modern clipboard API with fallback
- ✅ Individual language file downloads
- ✅ Proper JSON formatting with indentation
- ✅ Automatic file naming

### User Experience
- ✅ Real-time character counting
- ✅ Translation preview table
- ✅ Statistics dashboard
- ✅ Loading animations
- ✅ Success/error notifications
- ✅ Keyboard shortcuts
- ✅ Responsive design

## 🛠️ Technical Details

### Browser Compatibility
- ✅ Modern browsers (Chrome, Firefox, Safari, Edge)
- ✅ Mobile browsers
- ✅ Progressive Web App ready

### Performance
- ✅ Fast processing with async operations
- ✅ Efficient DOM manipulation
- ✅ Memory leak prevention
- ✅ Optimized for large translation sets

### Code Quality
- ✅ Modern JavaScript (ES6+)
- ✅ Clean, maintainable code
- ✅ Error handling throughout
- ✅ Modular function structure

## 🎯 Perfect for

- **Web Developers**: Generate i18n files for React, Vue, Angular projects
- **Content Managers**: Create translation files for websites
- **Localization Teams**: Standardize translation key formats
- **QA Teams**: Test internationalization implementations
- **Students**: Learn about i18n best practices

## 🔄 Version History

### v2.0 (Current)
- Complete UI redesign with modern styling
- Enhanced key generation algorithm
- Added preview table and statistics
- Improved error handling and validation
- Added keyboard shortcuts
- Modern clipboard API support
- Responsive design for all devices

### v1.0 (Original)
- Basic functionality
- Simple key generation
- Basic copy/paste functionality

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve this tool!

---

**Made with ❤️ for the internationalization community** 