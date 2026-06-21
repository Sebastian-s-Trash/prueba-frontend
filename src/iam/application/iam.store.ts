import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { User } from "../domain/user.entity";
import { SignInCommand } from "../domain/sign-in.command";
import { SignUpCommand } from "../domain/sign-up.command";
import { IamApi } from "../infrastructure/iam-api";
import { IamAssembler } from "../infrastructure/iam-assemblers";

const iamApi = new IamApi();

export const useIamStore = defineStore("iam", () => {
    const currentUser = ref<User | null>(null);
    const token = ref<string | null>(localStorage.getItem("token"));
    const errors = ref<string[]>([]);
    const isLoading = ref<boolean>(false);

    const isSignedIn = computed(() => !!token.value && !!currentUser.value);

    function initializeSession() {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("currentUser");
        if (storedToken && storedUser) {
            token.value = storedToken;
            currentUser.value = JSON.parse(storedUser) as User;
        }
    }

    async function signIn(command: SignInCommand): Promise<boolean> {
        isLoading.value = true;
        errors.value = [];
        try {
            const resource = IamAssembler.toSignInResource(command);
            const response = await iamApi.signIn(resource);
            const authUser = response.data;

            token.value = authUser.Token;
            localStorage.setItem("token", authUser.Token);

            const userEntity = IamAssembler.toEntityFromSignInResponse(authUser);
            currentUser.value = userEntity;
            localStorage.setItem("currentUser", JSON.stringify(userEntity));
            return true;
        } catch (err: any) {
            const errMsg = err.response?.data?.message || err.message || "Failed to sign in";
            errors.value.push(errMsg);
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    async function signUp(command: SignUpCommand): Promise<boolean> {
        isLoading.value = true;
        errors.value = [];
        try {
            const resource = IamAssembler.toSignUpResource(command);
            await iamApi.signUp(resource);
            return true;
        } catch (err: any) {
            const errMsg = err.response?.data?.message || err.message || "Failed to sign up";
            errors.value.push(errMsg);
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    function signOut() {
        currentUser.value = null;
        token.value = null;
        localStorage.removeItem("token");
        localStorage.removeItem("currentUser");
    }

    async function updateProfile(username: string, email: string): Promise<boolean> {
        if (!currentUser.value) return false;
        isLoading.value = true;
        try {
            const response = await iamApi.updateProfile(currentUser.value.id, { Username: username, Email: email });
            const updatedUser = IamAssembler.toEntityFromUserResource(response.data);
            currentUser.value = updatedUser;
            localStorage.setItem("currentUser", JSON.stringify(updatedUser));
            return true;
        } catch (err: any) {
            errors.value.push(err.message);
            return false;
        } finally {
            isLoading.value = false;
        }
    }

    return {
        currentUser,
        token,
        errors,
        isLoading,
        isSignedIn,
        initializeSession,
        signIn,
        signUp,
        signOut,
        updateProfile
    };
});
