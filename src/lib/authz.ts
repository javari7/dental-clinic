import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"

/** Read the signed-in user's Kinde roles from the access token. */
export async function getKindeAccess() {
    const { isAuthenticated, getRoles, getPermissions, getUser } = getKindeServerSession()

    const [authenticated, roles, permissions, user] = await Promise.all([
        isAuthenticated(),
        getRoles(),
        getPermissions(),
        getUser(),
    ])

    // Kinde usually returns role objects, but accept string role claims too.
    // Use the role key first; the display name is a fallback for older claims.
    const roleClaims: unknown = roles
    const roleKeys = new Set(
        Array.isArray(roleClaims)
            ? roleClaims.flatMap((role: unknown) => {
                if (typeof role === "string") return [role.trim().toLowerCase()]
                if (!role || typeof role !== "object") return []

                const values = [
                    (role as Record<string, unknown>).key,
                    (role as Record<string, unknown>).name,
                ]

                return values
                    .filter((value): value is string => typeof value === "string")
                    .map((value) => value.trim().toLowerCase())
            })
            : []
    )
    const permissionKeys = new Set(
        (permissions?.permissions ?? []).map((permission) => permission.trim().toLowerCase())
    )

    // Print only authorization keys locally so missing/mismatched Kinde claims
    // are visible while debugging. Never log tokens or user profile data.
    if (process.env.NODE_ENV === "development") {
        console.info("[Kinde access]", {
            roles: [...roleKeys],
            permissions: [...permissionKeys],
        })
    }

    const isAdmin = roleKeys.has("admin") || permissionKeys.has("admin")
    const isManager = roleKeys.has("manager") || permissionKeys.has("manager")
    const isUser = roleKeys.has("user") || permissionKeys.has("user")
    const canManage = isAdmin || isManager

    return {
        authenticated,
        user,
        roleKeys,
        isAdmin,
        isManager,
        isUser,
        canManage,
        canViewCompleted: canManage || isUser,
    }
}
