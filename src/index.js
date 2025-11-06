import { concat } from "lodash";
// 定义对外提供的sdk
class SDK {
    constructor(options) {
        this.options = options;
    }
    int(options) {
        thiis.options = options;
    }
    add(a,b) {
        return a + b;
    }
    concat(a,b) {
        return concat(a,b);
    }
}

export default SDK;