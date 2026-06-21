export interface SignUpResource {
    Username: string;
    Email: string;
    Password?: string;
}

export interface SignInResource {
    Username: string;
    Password?: string;
}

export interface UpdateProfileResource {
    Username: string;
    Email: string;
}

export interface RecoverPasswordResource {
    Username: string;
    NewPassword?: string;
}

export interface AuthenticatedUserResource {
    Id: number;
    Username: string;
    Email: string;
    Token: string;
}

export interface UserResource {
    Id: number;
    Username: string;
    Email: string;
}
