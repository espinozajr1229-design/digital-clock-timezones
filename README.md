# 🕐 Digital Clock - Multiple Time Zones

A modern, interactive digital clock that displays the current time across multiple time zones with real-time updates.

## ✨ Features

- **Real-Time Updates** - Clock updates every second
- **Multiple Time Zones** - Add, remove, and manage multiple time zones
- **Beautiful UI** - Modern gradient design with smooth animations
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Persistent Storage** - Your selected time zones are saved in browser storage
- **Time Zone Search** - Quick search and selection from available time zones
- **UTC Offset Display** - Shows UTC offset for each time zone
- **Date Display** - Shows current date for each time zone

## 🚀 Quick Start

1. **Clone the Repository**
   ```bash
   git clone https://github.com/espinozajr1229-design/digital-clock-timezones.git
   cd digital-clock-timezones
   ```

2. **Open in Browser**
   ```bash
   # Simply open index.html in your browser
   open index.html
   # or
   start index.html
   ```

3. **No Installation Required!** - This is a pure HTML/CSS/JavaScript application

## 📖 Usage Guide

### Adding Time Zones

**Method 1: Using the Input Field**
- Type a time zone name (e.g., `America/New_York`)
- Click "Add Timezone" or press Enter

**Method 2: From the Timezone List**
- Scroll through or search the timezone list at the bottom
- Click on any timezone to add it instantly

### Removing Time Zones

- Hover over any clock card
- Click the **×** button in the top-right corner

### Resetting to Defaults

- Click the **"Reset to Defaults"** button
- Returns to the original 4 time zones (New York, London, Tokyo, Sydney)

### Searching Time Zones

- Use the search box in the timezone list
- Supports partial matching (e.g., typing "New" finds all New York zones)

## 🎨 Features in Detail

### Default Time Zones
The app comes pre-loaded with these time zones:
- 🗽 **America/New_York** (Eastern Time)
- 🇬🇧 **Europe/London** (Greenwich Mean Time)
- 🗾 **Asia/Tokyo** (Japan Standard Time)
- 🦘 **Australia/Sydney** (Australian Eastern Time)

### Information Display
Each clock card shows:
- **Timezone Name** - The IANA timezone identifier
- **Digital Time** - Current time in HH:MM:SS format
- **Date** - Current date (Day, Month DD, YYYY)
- **UTC Offset** - Time difference from UTC

## 📋 Available Time Zones

The app includes 26 major time zones:

**North America**
- America/New_York, America/Chicago, America/Denver, America/Los_Angeles
- America/Anchorage, Pacific/Honolulu, America/Toronto, America/Mexico_City

**South America**
- America/Sao_Paulo

**Europe**
- Europe/London, Europe/Paris, Europe/Berlin, Europe/Moscow

**Africa**
- Africa/Cairo, Africa/Johannesburg, Africa/Lagos

**Asia & Middle East**
- Asia/Dubai, Asia/Kolkata, Asia/Bangkok, Asia/Hong_Kong
- Asia/Shanghai, Asia/Tokyo, Asia/Seoul

**Oceania**
- Australia/Sydney, Australia/Melbourne, Pacific/Auckland

## 💾 Data Persistence

Your selected time zones are automatically saved to browser local storage. When you return to the page, your previous selections are restored.

## 🏗️ How It Works

### Time Calculation
- Uses JavaScript's `Intl.DateTimeFormat` API for accurate timezone conversion
- No external dependencies required
- Works entirely in the browser

### Real-Time Updates
- Clock updates every 1000ms (1 second)
- Uses `setInterval()` for continuous updates
- Smooth, responsive updates

### Timezone Validation
- Validates timezone strings against the IANA timezone database
- Prevents invalid entries
- User-friendly error messages

## 🛠️ Project Structure

```
digital-clock-timezones/
├── index.html      # Main HTML structure
├── styles.css      # Styling and animations
├── script.js       # Core application logic
└── README.md       # This file
```

## 💻 Browser Compatibility

| Browser | Support |
|---------|----------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| IE 11   | ⚠️ Limited |

## 🎨 Customization

### Change Default Time Zones
Edit `script.js` and modify the `DEFAULT_TIMEZONES` array:

```javascript
const DEFAULT_TIMEZONES = [
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
    'Australia/Sydney'
];
```

### Add More Time Zones
Edit the `TIMEZONES` array in `script.js` to add more options to the timezone list.

### Customize Colors
Edit the CSS variables at the top of `styles.css`:

```css
:root {
    --primary-color: #1e3c72;
    --secondary-color: #2a5298;
    --accent-color: #00d4ff;
    --text-color: #ffffff;
    --bg-color: #0f1419;
    --card-bg: #1a1f2e;
    --border-color: #2a3f5f;
}
```

## 🚀 Advanced Features

### Add a Custom Timezone
```javascript
TIMEZONES.push('Your/Timezone');
```

### Programmatically Add Timezone
```javascript
app.quickAddTimezone('America/Denver');
```

### Clear All
```javascript
app.selectedTimezones = [];
app.saveToStorage();
app.render();
```

## 📝 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📞 Support

For issues or questions, please open a GitHub issue.

---

**Enjoy keeping track of time across the globe! 🌍⏰**