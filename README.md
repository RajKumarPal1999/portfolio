# Raj Kumar Pal | Portfolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/Nginx-009639?logo=nginx&logoColor=white)

My personal portfolio as a Linux System Administrator, with a clickable Linux-style terminal.

**[View the live site](https://rajkumarpal1999.github.io/portfolio/)**

[Features](#features) · [Terminal](#try-the-terminal) · [Run it](#run-it) · [Contact](#contact)

## Features

- Terminal with command history and Tab completion
- Typing effect and filterable skill tabs
- Expandable experience cards
- Interactive view of my AWS image compression project
- Résumé download
- Responsive layout with light and dark modes

## Try the terminal

| Command | Shows |
|---|---|
| `whoami` | Who I am |
| `skills` | Main tools |
| `experience` | Where I have worked |
| `education` | My degree |
| `projects` | My AWS project |
| `certifications` | My certificates |
| `contact` | My email |
| `help` | All commands |
| `clear` | Clears the screen |

## Run it

<details>
<summary><b>Open locally</b></summary>

```bash
git clone https://github.com/RajKumarPal1999/portfolio.git
cd portfolio
```

Then open `index.html` in your browser.
</details>

<details>
<summary><b>Run with Docker (for example on AWS EC2)</b></summary>

```bash
docker build -t portfolio .
docker run -d --name portfolio --restart unless-stopped -p 80:80 portfolio
```

Visit `http://localhost`, or your server's public IP with port 80 open. You may need `sudo`.
</details>

<details>
<summary><b>Project structure</b></summary>

```
portfolio/
├── index.html    # content and layout
├── style.css     # design
├── script.js     # interactivity
├── resume.pdf    # downloadable résumé
├── Dockerfile    # Nginx container
└── README.md
```
</details>

## Contact

**Raj Kumar Pal**, Mumbai · [rpal8882@gmail.com](mailto:rpal8882@gmail.com) · [GitHub](https://github.com/RajKumarPal1999)
