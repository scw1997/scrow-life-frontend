const getEnv = () => {
    let apiOrigin, envName;

    switch (true) {
        // 本地开发环境
        default:
            apiOrigin = 'http://192.168.75.1:8080';
            envName = 'local';
            break;
    }

    return { apiOrigin, envName };
};
// 环境信息
export const environment: { apiOrigin: string; envName: string } = getEnv();

/*
    常用正则表达式整理
 */
export const Reg = {
    // 自然数（0，1，2，3，4）
    natureNo: /^(0|[1-9][0-9]*)$/,
    // 非0数量（1，2，3...）
    noZeroAmount: /^[1-9]\d*$/,
    // 手机号码
    mobileTel: /^1(3[0-9]|4[01456879]|5[0-35-9]|6[2567]|7[0-8]|8[0-9]|9[0-35-9])\d{8}$/,
    // 固定电话号码（带区号）
    fixedTel: /^(0\d{2,3})-?(\d{7,8})$/,
    // url地址(以http或https开头)
    url: /^(https?):\/\/[\w-]+(\.[\w-]+)+([\w\-.,@?^=%&:/~+#]*[\w\-@?^=%&/~+#])?$/,
    // 最多两位小数的数字
    fixed2No: /^(([1-9]{1}\d*)|(0{1}))(\.\d{1,2})?$/,
    // 最多四位小数的数字
    fixed4No: /^(([1-9]{1}\d*)|(0{1}))(\.\d{1,4})?$/,
    // 邮箱正则
    email: /^[a-zA-Z0-9_.-]+@[a-zA-Z0-9-]+(\\.[a-zA-Z0-9-]+)*\.[a-zA-Z0-9]{2,6}$/
};
