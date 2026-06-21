export interface SignUpResource {
    username: string;
    email: string;
    password?: string;
}

export interface SignInResource {
    username: string;
    password?: string;
}

export interface UpdateProfileResource {
    username: string;
    email: string;
}

export interface RecoverPasswordResource {
    username: string;
    newPassword?: string;
}

export interface AuthenticatedUserResource {
    id: number;
    username: string;
    email: string;
    token: string;
}

export interface UserResource {
    id: number;
    username: string;
    email: string;
}
