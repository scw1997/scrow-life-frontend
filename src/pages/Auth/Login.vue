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
import useGlobalStore from '@/store';
const formRef = ref<FormInst | null>(null);
const router = useRouter();
const store = useGlobalStore();

const model = ref({
    username: null,
    password: null
});
const rules: FormRules = {
    username: {
        required: true,
        trigger: ['blur', 'input'],
        message: '请输入用户名'
    },
    password: {
        required: true,
        trigger: ['blur', 'input'],
        message: '请输入密码'
    }
};

const handleSubmit = async () => {
    formRef.value?.validate(async (errors) => {
        if (!errors) {
            message.loading(true);
            const data = await http.post(user.login, { ...model.value });
            if (data) {
                store.setToken(data.token);
                store.setUserInfo(data.userInfo);

                message.success('登录成功');
                router.push({ name: 'index' });
            }
        }
    });
};
</script>

<template>
    <div>
        <h2 class="title">登录</h2>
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
            <n-form-item label="账号" path="username">
                <n-input
                    v-model:value="model.username"
                    :maxlength="20"
                    placeholder="用户名或邮箱地址"
                />
            </n-form-item>

            <n-form-item label="密码" path="password">
                <n-input v-model:value="model.password">
                    <template #suffix>
                        <n-button
                            text
                            round
                            type="primary"
                            @click="
                                () => {
                                    router.push({ name: 'findPwd' });
                                }
                            "
                        >
                            忘记密码
                        </n-button>
                    </template>
                </n-input>
            </n-form-item>
            <NSpace size="large" align="center" class="space" justify="center">
                <n-button class="btn-submit" round type="primary" @click="handleSubmit">
                    登录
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
                    还没账号，去注册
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
