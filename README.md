# 🧮 Rust Calculator

A beautiful, modern calculator application built with **Tauri** and **React**. This project demonstrates the power of combining Rust's performance with React's UI capabilities to create a native desktop application.

![Calculator Preview](https://img.shields.io/badge/Platform-Desktop-blue) ![Rust](https://img.shields.io/badge/Rust-000000?style=flat&logo=rust&logoColor=white) ![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB) ![Tauri](https://img.shields.io/badge/Tauri-FFC131?style=flat&logo=tauri&logoColor=black)

## ✨ Features

- **🔢 Basic Operations**: Addition, subtraction, multiplication, division
- **🎨 Modern UI**: Beautiful gradient design with smooth animations
- **⚡ High Performance**: Rust backend for lightning-fast calculations
- **🖥️ Native Desktop App**: Cross-platform native application
- **📱 Responsive Design**: Works on different screen sizes
- **🛡️ Error Handling**: Proper error messages for invalid operations
- **⌨️ Interactive Controls**: Clear, delete, and decimal point support

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher)
- **Rust** (latest stable version)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd first-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Rust environment** (if not already done)
   ```bash
   # Install Rust
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
   
   # Load Rust environment
   source $HOME/.cargo/env
   ```

4. **Run the application**
   ```bash
   npm run tauri dev
   ```

## 🏗️ Project Structure

```
first-app/
├── src/                    # React frontend
│   ├── App.jsx            # Main calculator component
│   ├── App.css            # Calculator styles
│   └── main.jsx           # React entry point
├── src-tauri/             # Rust backend
│   ├── src/
│   │   ├── lib.rs         # Calculator logic & Tauri commands
│   │   └── main.rs        # Application entry point
│   ├── Cargo.toml         # Rust dependencies
│   └── tauri.conf.json    # Tauri configuration
└── package.json           # Node.js dependencies
```

## 🔧 Architecture

### Frontend (React)
- **State Management**: React hooks for calculator state
- **UI Components**: Modern button grid with gradient styling
- **Event Handling**: Click handlers for numbers, operators, and functions
- **Tauri Integration**: Uses `invoke()` to call Rust backend

### Backend (Rust)
- **Expression Parser**: Recursive descent parser for mathematical expressions
- **Operator Precedence**: Follows standard mathematical order of operations
- **Error Handling**: Comprehensive error handling with descriptive messages
- **Tauri Commands**: Exposed `calculate` function for frontend communication

## 🎯 Key Components

### Calculator Logic (`src-tauri/src/lib.rs`)
```rust
#[tauri::command]
fn calculate(expression: &str) -> Result<f64, String> {
    // Parses and evaluates mathematical expressions
    // Handles: +, -, *, / with proper precedence
    // Returns: Result<f64, String> for error handling
}
```

### UI Components (`src/App.jsx`)
- **Display**: Shows current expression and result
- **Button Grid**: Interactive number pad and operators
- **Error Display**: Shows calculation errors
- **State Management**: Handles calculator state and user input

## 🎨 UI Features

- **Gradient Background**: Beautiful purple gradient design
- **Button Animations**: Hover and click effects
- **Color Coding**: Different colors for numbers, operators, and functions
- **Responsive Layout**: Adapts to different screen sizes
- **Modern Typography**: Clean, readable fonts

## 🛠️ Development

### Available Scripts

```bash
# Development mode (with hot reload)
npm run tauri dev

# Build for production
npm run tauri build

# Install Tauri CLI globally
cargo install tauri-cli
```

### Adding New Features

1. **Backend Functions**: Add new Tauri commands in `src-tauri/src/lib.rs`
2. **Frontend Integration**: Use `invoke()` to call new functions
3. **UI Components**: Add new buttons or features in `src/App.jsx`

## 🔮 Future Enhancements

- [ ] **Scientific Functions**: sin, cos, sqrt, log, etc.
- [ ] **Memory Functions**: M+, M-, MR, MC
- [ ] **Calculation History**: Store and display previous calculations
- [ ] **Keyboard Support**: Full keyboard input
- [ ] **Themes**: Dark/light mode toggle
- [ ] **Unit Converter**: Convert between different units
- [ ] **Graphing**: Basic function plotting

## 🐛 Troubleshooting

### Common Issues

1. **"cargo not found" error**
   ```bash
   # Solution: Load Rust environment
   source $HOME/.cargo/env
   ```

2. **Build failures**
   ```bash
   # Solution: Update Rust and dependencies
   rustup update
   cargo update
   ```

3. **Permission errors on macOS**
   ```bash
   # Solution: Allow the app in System Preferences > Security & Privacy
   ```

## 📚 Learning Resources

- [Tauri Documentation](https://tauri.app/)
- [Rust Book](https://doc.rust-lang.org/book/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Tauri](https://tauri.app/) - The modern way to build desktop apps
- Powered by [Rust](https://www.rust-lang.org/) - A language empowering everyone to build reliable and efficient software
- UI created with [React](https://react.dev/) - A JavaScript library for building user interfaces
- Bundled with [Vite](https://vitejs.dev/) - Next generation frontend tooling

---

**Happy Calculating! 🧮✨**