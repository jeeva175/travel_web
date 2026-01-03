# Node.js Installation Instructions

## ⚠️ Important Note

Winget has started downloading Node.js, but the installation may require one of the following:

### Option 1: Complete the Installation (Recommended)

1. **Check if an installer window opened** - Look for a Node.js installer window on your screen
2. **If an installer window is open:**
   - Click "Next" through the installation wizard
   - Accept the license agreement
   - Click "Install"
   - Wait for installation to complete
   - Click "Finish"

3. **Close and reopen your terminal/PowerShell window**
   - Close the current terminal
   - Open a NEW PowerShell or Command Prompt window
   - Navigate back to: `cd C:\Users\ashwi\OneDrive\Desktop\travel_web`

4. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```

### Option 2: Manual Installation (If Option 1 doesn't work)

1. **Download Node.js directly:**
   - Go to: https://nodejs.org/
   - Download the LTS version (recommended)
   - Run the installer
   - Follow the installation wizard
   - Restart your terminal after installation

2. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```

## After Node.js is Installed

Once Node.js is installed and verified, run these commands in your project directory:

```bash
cd C:\Users\ashwi\OneDrive\Desktop\travel_web
npm install
npm run dev
```

The application will start at `http://localhost:5173`

