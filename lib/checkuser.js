import { currentUser } from "@clerk/nextjs/server"
import { db } from "./prisma";

export const checkUser = async (params) => {
    //here user get all the info that clerk store while doing login or signup
    const user = await currentUser();


    if (!user) { // here user means user just logged in using clerk
        return null;
    }

    try {
        const loggedInUser = await db.user.findUnique({ // here user means User table in db
            where: {
                clerkUserId: user.id,
            },
            include: {
                transactions: {
                    where: {
                        type: "CREDIT_PURCHASE",
                        // Only get transactions from current month
                        createdAt: {
                            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                        },
                    },
                    orderBy: {
                        createdAt: "desc",
                    },
                    take: 1,
                },
            },
        });

        // Case-1: loggedInUser mil gaya (User already exists in DB)
        // To ye chalega:
        if (loggedInUser) {
            return loggedInUser
        }


        // Case - 2: loggedInUser = null Yani:
        // User login to hua hai Lekin database me entry nahi hai Wo new user hai
        // First time login kar raha hai Tab niche ka code run hoga:
        //ye database mein new user ka data save karta hai
        const name = `${user.firstName} ${user.lastName}`;

        const newUser = await db.user.create({
            data: {
                clerkUserId: user.id,
                name,
                imageUrl: user.imageUrl,
                email: user.emailAddresses[0].emailAddress,
                transactions: {
                    create: {
                        type: "CREDIT_PURCHASE",
                        packageId: "free_user",
                        amount: 2,
                    },
                },
            },
        });

        return newUser;
    } catch (error) {
        console.log(error.message);
    }
};