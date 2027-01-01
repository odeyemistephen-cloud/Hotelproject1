# Hotel Miranda

A responsive hotel website concept for presenting rooms, hospitality facilities, dining, news, and a front-end booking enquiry form.

## Demo

A public live deployment is not currently configured. Follow the local setup below to view the project.

## Features

- Hotel landing page with section navigation and mobile menu
- Room cards with descriptions and sample nightly rates
- Booking enquiry form with arrival, departure, and guest fields
- Client-side date validation and booking confirmation message
- Facilities, food menu, news articles, and video section
- Responsive layouts, scroll-to-top control, and Remix Icon interface elements

## Built with

- HTML5
- CSS3
- JavaScript
- Remix Icon (CDN)

## Run locally

```bash
git clone https://github.com/odeyemistephen-cloud/Hotelproject1.git
cd Hotelproject1
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. The root `index.html` redirects to the hotel page.

## Project structure

- `index.html` - redirects to the main page
- `hotel/hotel.html` - hotel page markup
- `css/styles.css` - page styling and responsive layouts
- `js/script.js` - mobile navigation, scroll controls, and booking form validation
- `cssimages/` - image and video assets

## Project status

This is a front-end portfolio concept. The booking form validates dates and displays a browser confirmation only; it does not submit reservations, process payments, or connect to a backend. Several promotional and footer links are placeholders.

## Possible next steps

- Connect booking requests to a backend service
- Replace placeholder links and sample contact details
- Publish a live demo and add a project screenshot
- Review accessibility and optimize media assets
