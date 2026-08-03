import { NextAuthOptions, Session } from "next-auth";
import { getServerSession } from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

// Helper to get the session without pnpm type conflicts
export async function getSession(): Promise<Session | null> {
  return getServerSession(authOptions as any);
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        identifier: { label: "Nom d'utilisateur ou Email", type: "text", placeholder: "jdoe ou jdoe@example.com" },
        password: { label: "Mot de passe", type: "password" }
      },
      async authorize(credentials) {
        console.log("Authorize called with credentials:", credentials?.identifier)
        
        if (!credentials?.identifier || !credentials?.password) {
          console.error("Missing credentials")
          throw new Error("Veuillez fournir un identifiant et un mot de passe");
        }

        const user = await prisma.user.findFirst({
          where: {
            OR: [
              { username: credentials.identifier },
              { email: credentials.identifier }
            ]
          },
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true
                  }
                }
              }
            }
          }
        });

        console.log("User found:", user ? user.username : "NO")
        
        if (!user || !user.passwordHash) {
          console.error("User not found or no password hash")
          throw new Error("Identifiant ou mot de passe incorrect");
        }

        if (!user.isActive) {
          console.error("User not active")
          throw new Error("Ce compte a été désactivé");
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.passwordHash);
        console.log("Password valid:", isPasswordValid)

        if (!isPasswordValid) {
          console.error("Invalid password")
          throw new Error("Identifiant ou mot de passe incorrect");
        }

        console.log("Authorization successful for:", user.username)
        return {
          id: user.id,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          role: user.role.name,
          permissions: user.role.permissions.map(rp => rp.permission.code)
        };
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.permissions = user.permissions;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.permissions = token.permissions as string[];
      }
      return session;
    }
  },
  pages: {
    signIn: "/login",
    error: "/login"
  },
  secret: process.env.NEXTAUTH_SECRET,
};
