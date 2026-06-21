import { SignInCommand } from "../domain/sign-in.command";
import { SignUpCommand } from "../domain/sign-up.command";
import { User } from "../domain/user.entity";
import type { SignInResource, SignUpResource, AuthenticatedUserResource, UserResource } from "./iam-resources";

export class IamAssembler {
    static toSignInResource(command: SignInCommand): SignInResource {
        return {
            username: command.username,
            password: command.password
        };
    }

    static toSignUpResource(command: SignUpCommand): SignUpResource {
        return {
            username: command.username,
            email: command.email,
            password: command.password
        };
    }

    static toEntityFromSignInResponse(resource: AuthenticatedUserResource): User {
        return new User(resource.id, resource.username, resource.email);
    }

    static toEntityFromUserResource(resource: UserResource): User {
        return new User(resource.id, resource.username, resource.email);
    }
}
