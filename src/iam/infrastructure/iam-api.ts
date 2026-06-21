import { BaseApi } from "../../shared/infrastructure/base-api";
import { BaseEndpoint } from "../../shared/infrastructure/base-endpoint";
import type { SignInResource, SignUpResource, UpdateProfileResource, RecoverPasswordResource, AuthenticatedUserResource, UserResource } from "./iam-resources";
import type { AxiosResponse } from "axios";

export class IamApi extends BaseApi {
    private signInEndpoint: BaseEndpoint;
    private signUpEndpoint: BaseEndpoint;
    private usersEndpoint: BaseEndpoint;

    constructor() {
        super();
        this.signInEndpoint = new BaseEndpoint(this, "/users/sign-in");
        this.signUpEndpoint = new BaseEndpoint(this, "/users/sign-up");
        this.usersEndpoint = new BaseEndpoint(this, "/users");
    }

    signIn(resource: SignInResource): Promise<AxiosResponse<AuthenticatedUserResource>> {
        return this.signInEndpoint.create<AuthenticatedUserResource, SignInResource>(resource);
    }

    signUp(resource: SignUpResource): Promise<AxiosResponse<string>> {
        return this.signUpEndpoint.create<string, SignUpResource>(resource);
    }

    updateProfile(userId: number, resource: UpdateProfileResource): Promise<AxiosResponse<UserResource>> {
        return this.usersEndpoint.update<UserResource, UpdateProfileResource>(userId, resource);
    }

    recoverPassword(resource: RecoverPasswordResource): Promise<AxiosResponse<string>> {
        return this.http.post<string>("/users/recover-password", resource);
    }

    deleteAccount(userId: number): Promise<AxiosResponse<string>> {
        return this.usersEndpoint.delete<string>(userId);
    }

    getUserById(userId: number): Promise<AxiosResponse<UserResource>> {
        return this.usersEndpoint.getById<UserResource>(userId);
    }

    getAllUsers(): Promise<AxiosResponse<UserResource[]>> {
        return this.usersEndpoint.getAll<UserResource[]>();
    }
}
