ARG NODE_VERSION="current"
ARG ALPINE_VERSION=""
ARG SERVICE_PORT="3000"

FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS node

# Construct the filesystem
WORKDIR /app
COPY . ./

# Install from package.json
RUN npm install
RUN npm run build

# Run node server
EXPOSE ${SERVICE_PORT}
CMD [ "npm run start:prod" ]