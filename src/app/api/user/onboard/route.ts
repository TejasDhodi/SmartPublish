import { NextRequest } from "next/server"
import { PutCommand } from "@aws-sdk/lib-dynamodb"
import { docClient, USER_TABLE_NAME } from "@/lib/db/dynamodb"

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { userId, email, fullName, phoneNumber, niche, roles, goals } = body

        if (!userId || !email || !fullName || !niche || !roles || !goals) {
            return Response.json(
                { error: "Missing required fields" },
                { status: 400 }
            )
        }

        const item: Record<string, unknown> = {
            userId: `USER#${userId}`,
            email,
            fullName,
            niche,
            roles,
            goals,
            onboarding: true,
            createdAt: new Date().toISOString(),
        }

        if (phoneNumber) {
            item.phoneNumber = phoneNumber
        }

        await docClient.send(
            new PutCommand({
                TableName: USER_TABLE_NAME,
                Item: item,
            })
        )

        return Response.json({ success: true })
    } catch (error) {
        console.error("DynamoDB onboard error:", error)
        return Response.json(
            { error: "Failed to save profile. Please try again." },
            { status: 500 }
        )
    }
}
