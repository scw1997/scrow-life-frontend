<script setup lang="ts">
import {
    NForm,
    NFormItem,
    NInput,
    NButton,
    NSpace,
    NInputGroup,
    NCountdown,
    type FormInst,
    type FormRules
} from 'naive-ui';
import { ref, h, onMounted } from 'vue';
import notification from '@/utils/notification.ts';
import { Reg } from '@/utils/tools.ts';
import http from '@/utils/http.ts';
import { user } from '@/api';
import message from '@/utils/message.ts';
import { useRouter } from 'vue-router';
const formRef = ref<FormInst | null>(null);
const router = useRouter();

const model = ref({
    email: null,
    username: null,
    password: null,
    confirm_password: null,
    email_code: null
});
const countdownActive = ref(false);
const rules: FormRules = {
    username: {
        required: true,
        trigger: ['blur', 'input'],
        message: '请输入用户名'
    },
    password: {
        required: true,
        trigger: ['blur', 'input'],
        message: '请输入密码',
        validator: (_, _1) => {
            formRef.value
                ?.validate(() => {}, ['confirmPassword'])
                .catch((e) => {
                    // console.log(e);
                });
            return true;
        }
    },
    confirm_password: {
        required: true,
        trigger: ['blur', 'input'],
        message: '密码无效或两次输入的密码不一致',
        validator: (_, value) => {
            return !!value && value === model.value.password
                ? true
                : new Error('密码无效或两次输入的密码不一致');
        }
    },
    email: {
        required: true,
        trigger: ['blur', 'input'],
        message: '请输入正确的邮箱格式',
        validator: (_, value) => {
            return Reg.email.test(value) ? true : new Error('请输入正确的邮箱格式');
        }
    },
    email_code: {
        required: true,
        trigger: ['blur', 'input'],
        message: '请输入邮箱验证码'
    }
};

const renderCountDown = (props: {
    hours: number;
    minutes: number;
    seconds: number;
    milliseconds: number;
}) => {
    return h(
        NButton,
        { disabled: true, class: 'countdown-button' },
        () => `${props.minutes === 1 ? 60 : props.seconds}秒后可重新获取`
    );
};

const handleSendCode = async () => {
    await formRef.value?.validate(() => {}, ['email']);
    message.loading(true);
    await http.post(user.sendCode, { email: model.value.email });
    message.loading(false);
    countdownActive.value = true;
};

const handleSubmit = async () => {
    formRef.value?.validate(async (errors) => {
        if (!errors) {
            message.loading(true);
            await http.post(user.register, { ...model.value });
            message.success('注册成功');
            router.push({ name: 'login' });
        }
    });
};
</script>

<template>
    <div>
        <h2 class="title">注册</h2>
        <n-form
            ref="formRef"
            :model="model"
            :rules="rules"
            label-placement="left"
            label-width="auto"
            require-mark-placement="right-hanging"
            size="medium"
            :style="{
                maxWidth: '640px'
            }"
        >
            <n-form-item label="用户名" path="username">
                <n-input v-model:value="model.username" :maxlength="20" />
            </n-form-item>
            <n-form-item label="邮箱" path="email">
                <n-input v-model:value="model.email" />
            </n-form-item>
            <n-input-group>
                <n-form-item label="邮箱验证码" path="email_code">
                    <n-input v-model:value="model.email_code" />
                </n-form-item>
                <NButton v-if="countdownActive === false" @click="handleSendCode">
                    获取验证码
                </NButton>
                <n-countdown
                    v-else
                    :duration="60000"
                    :active="countdownActive"
                    :render="renderCountDown"
                    @finish="countdownActive = false"
                />
            </n-input-group>

            <n-form-item label="密码" path="password">
                <n-input v-model:value="model.password" />
            </n-form-item>
            <n-form-item label="确认密码" path="confirm_password">
                <n-input v-model:value="model.confirm_password" />
            </n-form-item>
            <NSpace size="large" align="center" class="space" justify="center">
                <n-button class="btn-submit" round type="primary" @click="handleSubmit">
                    注册
                </n-button>
                <NButton
                    text
                    type="primary"
                    @click="
                        () => {
                            router.push({ name: 'login' });
                        }
                    "
                >
                    已有账号，去登录
                </NButton>
            </NSpace>
        </n-form>
    </div>
</template>

<style scoped lang="less">
.title {
    text-align: center;
}
.space {
    margin: 0 auto;
}
</style>
