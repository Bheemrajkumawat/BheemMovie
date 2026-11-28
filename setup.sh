
#!/bin/bash

# Frontend folders
mkdir -p frontend/src/assets

mkdir -p frontend/src/components/common
mkdir -p frontend/src/components/layout
mkdir -p frontend/src/components/movie

mkdir -p frontend/src/pages/user
mkdir -p frontend/src/pages/admin
mkdir -p frontend/src/pages/auth

mkdir -p frontend/src/redux/slices
mkdir -p frontend/src/services
mkdir -p frontend/src/routes

# User pages
touch frontend/src/pages/user/{Home,Movies,MovieDetails,SeatBooking,MyBookings,Profile}.jsx

# Admin pages
touch frontend/src/pages/admin/{Dashboard,Movies,Theatres,Shows,Bookings,Users}.jsx

# Auth pages
touch frontend/src/pages/auth/{Login,Register}.jsx

# Redux and services
touch frontend/src/redux/store.js
touch frontend/src/services/api.js

# Routes
touch frontend/src/routes/{AppRoutes,ProtectedRoute,AdminRoute}.jsx

# Backend folders
mkdir -p backend/src/config
mkdir -p backend/src/models
mkdir -p backend/src/controllers
mkdir -p backend/src/routes
mkdir -p backend/src/middlewares
mkdir -p backend/src/services
mkdir -p backend/src/utils
mkdir -p backend/src/validators

# Config
touch backend/src/config/{db,cloudinary}.js

# Models
touch backend/src/models/{User,Movie,Theatre,Screen,Seat,Show,Booking,Payment,Review}.js

# Middlewares
touch backend/src/middlewares/{authMiddleware,adminMiddleware,errorMiddleware}.js

# Backend entry files
touch backend/src/{app,server}.js

# Environment files
touch backend/.env
touch backend/.env.example

# Root README
touch README.md

echo "CineBook folder structure created successfully!"
