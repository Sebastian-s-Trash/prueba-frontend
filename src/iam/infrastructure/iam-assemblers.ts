import { SignInCommand } from "../domain/sign-in.command";
import { SignUpCommand } from "../domain/sign-up.command";
import { User } from "../domain/user.entity";
import type { SignInResource, SignUpResource, AuthenticatedUserResource, UserResource } from "./iam-resources";

export class IamAssembler {
    static toSignInResource(command: SignInCommand): SignInResource {
        return {
            Username: command.username,
            Password: command.password
        };
    }

    static toSignUpResource(command: SignUpCommand): SignUpResource {
        return {
            Username: command.username,
            Email: command.email,
            Password: command.password
        };
    }

    static toEntityFromSignInResponse(resource: AuthenticatedUserResource): User {
        return new User(resource.Id, resource.Username, resource.Email);
    }

    static toEntityFromUserResource(resource: UserResource): User {
        return new User(resource.Id, resource.Username, resource.Email);
    }
}
