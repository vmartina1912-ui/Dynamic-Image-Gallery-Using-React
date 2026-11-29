# Dynamic Image Gallery Using React

## Project Overview

The Dynamic Image Gallery is a responsive web application developed using React. It displays multiple images in a clean and organized grid layout.

The project demonstrates reusable React components, arrays of objects, the `map()` method, props, and React Fragments. Image details are stored in an array, allowing new images to be added dynamically without modifying the JSX structure.

## Technologies Used

- **React.js** – Building reusable UI components.
- **JavaScript (ES6)** – Managing image data and rendering dynamic content.
- **HTML5 / JSX** – Structuring the application.
- **CSS3** – Styling and responsive gallery layout.
- **Vite** – React project setup and development server.

## Key Features

- Dynamic image rendering using the `map()` method.
- Reusable Image Card component.
- Image details stored in an array of objects.
- Props used to pass data from parent to child components.
- React Fragments to avoid unnecessary DOM elements.
- Responsive grid layout for desktop, tablet, and mobile devices.
- Hover effects and styled image cards.
- Easy addition of new images by updating the data array.

## Project Structure

```text
dynamic-image-gallery/
│
├── src/
│   ├── components/
│   │   ├── ImageCard.jsx
│   │   └── ImageGallery.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd dynamic-image-gallery
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## React Concepts Implemented

| Concept | Implementation |
|---|---|
| Components | ImageCard and ImageGallery |
| Props | Passing image URL, title, and description |
| Arrays and Objects | Storing image details |
| map() | Dynamically rendering image cards |
| React Fragments | Grouping elements without extra DOM nodes |
| CSS Grid | Arranging image cards |
| Media Queries | Making the gallery responsive |
| Unique Keys | Identifying each rendered image card |

## How It Works

1. Image details are stored in an array of objects.
2. The ImageGallery parent component accesses the array.
3. The `map()` method iterates through each image object.
4. Each image's URL, title, and description are passed to the ImageCard child component through props.
5. The ImageCard component displays the image and its related information.
6. CSS Grid and media queries ensure a responsive layout.

## Adding New Images

To add another image, simply add a new object to
