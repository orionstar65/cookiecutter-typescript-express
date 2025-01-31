#!/bin/bash

# Exit if any of the intermediate steps fail
set -e

source ${BITBUCKET_CLONE_DIR:-.}/profile.sh

bitbucket_build() {
    # Bitbucket build
    docker build ${BITBUCKET_CLONE_DIR}                         \
        --tag $DOCKER_IMAGE                                     \
        --platform linux/amd64                                  \
        --label build_at="$(date -u)"                           \
        --label build_by=bitbucket                              \
        --label build_image="${DOCKER_IMAGE}"                   \
        --label build_tag="${BITBUCKET_TAG}"                    \
        --label git_branch="${BITBUCKET_BRANCH}"                \
        --label git_commit="${BITBUCKET_COMMIT}"                \
        --label git_project="${BITBUCKET_PROJECT_KEY}"          \
        --label git_repo="${BITBUCKET_REPO_FULL_NAME}"          \
        --label git_repo_slug="${BITBUCKET_SLUG}"               \
        --build-arg NPM_TOKEN=$(gcloud auth print-access-token)

    check_return
}

bitbucket_release() {
    docker push ${DOCKER_IMAGE}
    check_return

    # Add our release branch tagging
    if [ "${BITBUCKET_BRANCH}" ]; then
        tag="${DOCKER_REPOSITORY}:${APP_VERSION}-${BITBUCKET_BRANCH}.${BITBUCKET_BUILD_NUMBER}"
        gcloud artifacts docker tags add "${DOCKER_IMAGE}" "${tag}"
        check_return
    fi

    # "main" releases "latest" tag
    if [ "${BITBUCKET_BRANCH}" == "main" ]; then
        tag="${DOCKER_REPOSITORY}:latest"
        gcloud artifacts docker tags add "${DOCKER_IMAGE}" "${tag}"
        check_return

    # "tag" releases the version as a tag (v1.0.1, etc.)
    elif [ "${BITBUCKET_TAG}" == "v${APP_VERSION}" ]; then
        tag="${DOCKER_REPOSITORY}:${APP_VERSION}"
        gcloud artifacts docker tags add "${DOCKER_IMAGE}" "${tag}"
        check_return
    fi
}

if [ $CI ]; then
    bitbucket_build
    bitbucket_release
fi
