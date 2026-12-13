FROM node:24-alpine
WORKDIR /shop
COPY public/ public/
COPY api/ api/
COPY service.mjs server.mjs test.mjs ./
USER node
RUN node --test test.mjs
ENV BOOKSHOP_CONTAINER=1
EXPOSE 3138
CMD ["node","server.mjs"]
