# Find a Coach 🎯

A modern Vue.js application that connects users with professional coaches across different specialties. Users can browse available coaches, view their profiles, contact them, and even register as coaches themselves.

## 🌐 Live Demo

**[View Live Application](https://vue-find-a-coach-61abb.web.app/coaches)**

## 📋 Features

### For Users

- **Browse Coaches**: View a list of available coaches with filtering options
- **Filter by Expertise**: Filter coaches by Frontend, Backend, or Career specialties
- **Coach Profiles**: View detailed coach information including rates and descriptions
- **Contact System**: Send messages to coaches through a built-in contact form
- **User Authentication**: Secure login/signup system

### For Coaches

- **Coach Registration**: Register as a coach with your expertise and rates
- **Manage Requests**: View and manage incoming contact requests
- **Profile Management**: Update your coaching profile and availability

### Technical Features

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Route Protection**: Authentication-based route guards
- **State Management**: Centralized state management with Vuex
- **Smooth Transitions**: Page transitions with Vue's transition system
- **Firebase Hosting**: Deployed on Firebase for reliable hosting

## 🛠️ Tech Stack

- **Frontend Framework**: Vue 3 (Composition API + Options API)
- **Routing**: Vue Router 4
- **State Management**: Vuex 4
- **Build Tool**: Vite
- **Styling**: CSS3 with Google Fonts (Roboto)
- **Hosting**: Firebase Hosting
- **Authentication**: Firebase Authentication (implied from auth module)

## 📁 Project Structure

```
src/
├── components/
│   ├── BaseDialog/          # Reusable dialog component
│   ├── BaseSpinner/         # Loading spinner component
│   ├── coaches/             # Coach-related components
│   │   ├── CoachFilter.vue  # Filter coaches by expertise
│   │   ├── CoachForm.vue    # Coach registration form
│   │   └── CoachItem.vue    # Individual coach card
│   ├── layout/
│   │   └── TheHeader.vue    # Main navigation header
│   ├── requests/
│   │   └── RequestItem.vue  # Individual request display
│   └── ui/                  # Reusable UI components
│       ├── BaseBadge.vue
│       ├── BaseButton.vue
│       └── BaseCard.vue
├── pages/
│   ├── auth/
│   │   └── UserAuth.vue     # Login/Signup page
│   ├── coaches/
│   │   ├── CoachDetail.vue      # Individual coach details
│   │   ├── CoachesList.vue      # Main coaches listing
│   │   └── CoachRegistration.vue # Coach signup form
│   ├── requests/
│   │   ├── ContactCoach.vue     # Contact form
│   │   └── RequestsReceived.vue # Coach's inbox
│   └── NotFound.vue         # 404 page
├── store/
│   └── modules/
│       ├── auth/            # Authentication state
│       ├── coaches/         # Coaches data management
│       └── requests/        # Contact requests management
├── App.vue                  # Root component
├── main.js                  # Application entry point
└── route.js                 # Router configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (^20.19.0 || >=22.12.0)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd find-a-coach
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🔧 Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with hot reload |
| `npm run build`   | Build for production                     |
| `npm run preview` | Preview production build locally         |

## 🎨 Key Components

### Authentication System

- Secure user registration and login
- Route guards for protected pages
- Automatic login persistence
- Auto-logout functionality

### Coach Management

- Coach registration with expertise selection
- Rate setting and profile customization
- Coach filtering and search functionality

### Request System

- Contact form for reaching out to coaches
- Request management for coaches
- Message threading and organization

## 🔒 Route Protection

The application implements route guards to protect certain pages:

- **Protected Routes** (require authentication):

  - `/register` - Coach registration
  - `/requests` - View received requests

- **Public Routes**:
  - `/coaches` - Browse coaches
  - `/coaches/:id` - View coach details
  - `/auth` - Login/Signup

## 🌟 Development Highlights

- **Modern Vue 3**: Utilizes the latest Vue.js features and best practices
- **Component Architecture**: Well-organized, reusable components
- **State Management**: Centralized state with Vuex modules
- **Responsive Design**: Mobile-first approach with clean UI
- **Performance**: Lazy-loaded routes for optimal loading times
- **Type Safety**: JSConfig for better development experience

## 🚀 Deployment

The application is deployed on Firebase Hosting. The deployment configuration is managed through:

- `firebase.json` - Firebase hosting configuration
- `.firebaserc` - Firebase project settings

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- **Live Demo**: https://vue-find-a-coach-61abb.web.app/coaches
- **Vue.js Documentation**: https://vuejs.org/
- **Vue Router**: https://router.vuejs.org/
- **Vuex**: https://vuex.vuejs.org/
- **Vite**: https://vitejs.dev/

---

Built with ❤️ using Vue.js
