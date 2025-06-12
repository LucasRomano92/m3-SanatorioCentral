"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var envs_1 = require("./config/envs");
var server_1 = __importDefault(require("./server"));
server_1.default.listen(envs_1.PORT, function () {
    console.info("server listening on port http://localhost:".concat(envs_1.PORT));
});
