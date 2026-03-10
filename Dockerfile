FROM node:20-alpine AS builder
WORKDIR /app
COPY index.html ./
COPY styles.css ./
COPY script.js ./

FROM nginx:alpine
COPY --from=builder /app /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]