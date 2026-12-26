FROM nginx:alpine
COPY index.html style.css script.js resume.pdf /usr/share/nginx/html/
EXPOSE 80
