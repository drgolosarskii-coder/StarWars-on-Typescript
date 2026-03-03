function pretty(arg) {
    return typeof arg === 'string' ? arg.trim() : +arg.toFixed(2);
}
console.log(pretty('    Hello      '));
console.log(pretty(3.1516926));
var SuccsessResponse = /** @class */ (function () {
    function SuccsessResponse(headers, body) {
        this.headers = headers;
        this.body = body;
    }
    return SuccsessResponse;
}());
var ErrorResponse = /** @class */ (function () {
    function ErrorResponse(headers, code) {
        this.headers = headers;
        this.code = code;
    }
    return ErrorResponse;
}());
function responseHandler(response) {
    if (response instanceof SuccsessResponse) {
        return { message: response.body };
    }
    else {
        return { message: response.code };
    }
}
var success = new SuccsessResponse(['Content-Type', 'application/json'], '{name:"Jonh"})');
var error = new ErrorResponse([], 400);
console.log(success);
console.log(error);
