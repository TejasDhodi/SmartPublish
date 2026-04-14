import { NextRequest } from "next/server"
import { GetCommand } from "@aws-sdk/lib-dynamodb"
import { docClient, USER_TABLE_NAME } from "@/lib/db/dynamodb"

export async function GET(request: NextRequest) {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
        return Response.json({ error: "userId is required" }, { status: 400 })
    }

    try {
        const result = await docClient.send(
            new GetCommand({
                TableName: USER_TABLE_NAME,
                Key: {
                    userId: `USER#${userId}`
                },
                ProjectionExpression: "onboarding",
            })
        )

        return Response.json({
            onboarding: result.Item?.onboarding === true,
            data: result
        })
    } catch (error) {
        console.error("DynamoDB status check error:", error)
        return Response.json(
            { error: "Failed to check status" },
            { status: 500 }
        )
    }
}
