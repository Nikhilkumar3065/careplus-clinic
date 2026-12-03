# CarePlus Clinic

CarePlus Clinic is a fictional healthcare website developed as a sample client website for the ChangeDesk AI project.

## Technology Stack

- HTML5
- CSS3
- JavaScript
- GitHub Pages (planned hosting)

## Website Pages

| Page | File | Description |
|---|---|---|
| Home | index.html | Clinic overview and healthcare services |
| About Us | about.html | Clinic history, mission and vision |
| Services | services.html | Available healthcare services |
| Doctors | doctors.html | Sample doctor profiles |
| Contact | contact.html | Contact information and demo appointment form |

## Features

- Responsive website design
- Mobile navigation menu
- Healthcare service cards
- Doctor profile cards
- Appointment form validation
- Active navigation highlighting
- Locally stored images

## Intentional Defects

This website contains intentional defects for testing ChangeDesk AI.

| Issue | File | Description |
|---|---|---|
| Broken link | about.html | Meet Our Doctors button points to our-doctors.html |
| Missing alt attribute | doctors.html | First doctor image has no alt attribute |
| Missing page title | services.html | HTML title element is missing |
| Oversized image | assets/images/clinic-hero.jpg | Image size exceeds 2 MB |
| Outdated phone number | contact.html | Old sample phone number: +91 00000 11111 |

These defects are deliberately included to test automated website health checks, AI-generated changes, pull requests, human approval and deployment workflows.

## Project Structure

```text
careplus-clinic/
├── index.html
├── about.html
├── services.html
├── doctors.html
├── contact.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── clinic-hero.jpg
│       ├── clinic-about.jpg
│       ├── doctor-1.jpg
│       ├── doctor-2.jpg
│       ├── doctor-3.jpg
│       ├── doctor-4.jpg
│       ├── doctor-5.jpg
│       └── doctor-6.jpg
└── README.md
```

## Run Locally

1. Clone the repository.
2. Open the project folder in VS Code.
3. Open index.html using the Live Server extension.

## Purpose

This website is used to demonstrate:

- AI-powered website modifications
- Automated website health checks
- GitHub branch and pull request creation
- Before-and-after screenshots
- Human review and approval
- Website deployment
- Change rollback

## Disclaimer

This is a demonstration website, not a real healthcare provider. All doctor profiles, qualifications, statistics and contact information are fictional. Images are AI-generated. The appointment form does not store or transmit patient information.