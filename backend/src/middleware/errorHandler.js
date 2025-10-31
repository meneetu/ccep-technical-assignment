// Central error handler middleware
function errorHandler(err, req, res, next) {
    // eslint-disable-next-line no-console
    console.error(err && err.stack ? err.stack : err);
    const status = err && err.statusCode ? err.statusCode : err && err.status ? err.status : 500;
    const message = err && err.message ? err.message : 'Internal Server Error';
    return res.status(status).json({ message });
}

module.exports = { errorHandler };
