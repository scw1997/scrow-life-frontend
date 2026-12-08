<script setup lang="ts">
import { NButton, NInputGroup, NInput, useMessage, NSpace, useNotification } from 'naive-ui';
import { useRouter } from 'vue-router';
import logo from '@/assets/logo.png';
import { onMounted, watch, watchEffect } from 'vue';
import http from '@/utils/http.ts';
import { user } from '@/api';
import useGlobalStore from '@/store';
window.$message = useMessage();
window.$notification = useNotification();

const store = useGlobalStore();
const router = useRouter();
const handleSearch = async () => {};

const getUserInfo = async () => {
    const data = await http.get(user.getMyInfo);
    store.setUserInfo(data);
};

watch(
    () => store.token,
    () => {
        if (store.token) {
            getUserInfo();
        }
    },
    { immediate: true }
);
</script>

<template>
    <section class="header">
        <main class="main">
            <section class="left">
                <img class="logo" :src="logo" alt="" />
                <div class="title">卷窝</div>
            </section>
            <section class="right">
                <NSpace align="center">
                    <NInputGroup>
                        <NInput round class="input-search" placeholder="请输入搜索内容" />
                        <NButton type="primary" ghost @click="handleSearch">搜索</NButton>
                    </NInputGroup>

                    <template v-if="!!store.userInfo">
                        <NButton
                            text
                            type="primary"
                            @click="
                                () => {
                                    router.push({ name: 'my' });
                                }
                            "
                        >
                            {{ store.userInfo?.username || '用户名' }}
                        </NButton>
                        <NButton
                            text
                            type="primary"
                            @click="
                                () => {
                                    store.clearUserStorage();
                                    router.push({ name: 'login' });
                                }
                            "
                        >
                            退出登录
                        </NButton>
                    </template>
                    <template v-else>
                        <NButton
                            text
                            type="primary"
                            @click="
                                () => {
                                    router.push({ name: 'login' });
                                }
                            "
                        >
                            登录
                        </NButton>
                        <NButton
                            text
                            type="primary"
                            @click="
                                () => {
                                    router.push({ name: 'register' });
                                }
                            "
                        >
                            注册
                        </NButton>
                    </template>
                </NSpace>
            </section>
        </main>
    </section>
</template>

<style scoped lang="less">
.header {
    height: 60px;
    flex: none;
    background-color: #fff;
    width: 100%;
    min-width: 1200px;
    .main {
        width: 100%;
        max-width: 1200px;
        padding: 0 20px;
        height: 100%;
        margin: 0 auto;
        display: flex;
        align-items: center;
        .left {
            flex: auto;
            display: flex;
            align-items: center;
            .logo {
                height: 40px;
                display: flex;
            }
            .title {
                font-size: 20px;
                font-weight: bold;
                padding-left: 10px;
                color: var(--theme-color);
            }
        }
        .right {
            flex: none;
            margin-left: auto;
            .input-search {
                width: 200px;
            }
        }
    }
}
</style>
