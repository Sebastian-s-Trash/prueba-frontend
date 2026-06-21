<template>
  <div class="min-h-screen flex items-center justify-center bg-[#070a13] px-4 relative overflow-hidden">
    <!-- Glowing neon backgrounds for aesthetics -->
    <div class="absolute w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-[120px] -top-20 -left-20"></div>
    <div class="absolute w-[450px] h-[450px] rounded-full bg-indigo-500/15 blur-[150px] -bottom-20 -right-20"></div>

    <div class="w-full max-w-md glass-card p-8 shadow-2xl relative z-10 border border-white/10">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-extrabold tracking-tight text-white mb-2">
          Welcome to <span class="gradient-text">ElectroCorp</span>
        </h2>
        <p class="text-sm text-gray-400">Control & monitor your smart home</p>
      </div>

      <form @submit.prevent="handleSignIn" class="space-y-6">
        <div>
          <pv-float-label>
            <pv-input-text id="username" v-model="username" class="w-full bg-slate-900/50 border-slate-700 text-white" required />
            <label for="username" class="text-gray-400">Username</label>
          </pv-float-label>
        </div>

        <div>
          <pv-float-label>
            <pv-input-text id="password" type="password" v-model="password" class="w-full bg-slate-900/50 border-slate-700 text-white" required />
            <label for="password" class="text-gray-400">Password</label>
          </pv-float-label>
        </div>

        <div v-if="iamStore.errors.length" class="p-3 bg-red-900/30 border border-red-500/30 rounded-lg text-sm text-red-400">
          <p v-for="err in iamStore.errors" :key="err">{{ err }}</p>
        </div>

        <div>
          <pv-button type="submit" label="Sign In" icon="pi pi-sign-in" :loading="iamStore.isLoading" class="w-full btn-primary py-3 text-white font-bold" />
        </div>
      </form>

      <div class="mt-6 text-center text-sm">
        <span class="text-gray-400">Don't have an account? </span>
        <router-link to="/iam/sign-up" class="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
          Sign Up
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useIamStore } from '../../application/iam.store';
import { SignInCommand } from '../../domain/sign-in.command';

const router = useRouter();
const iamStore = useIamStore();

const username = ref('');
const password = ref('');

async function handleSignIn() {
  const command = new SignInCommand(username.value, password.value);
  const success = await iamStore.signIn(command);
  if (success) {
    router.push('/dashboard');
  }
}
</script>
