import z from 'zod';

import { XrayWebhookSchema } from './xray-webhook.schema';

export const BlacklistReportSchema = z.object({
    id: z.number(),
    userId: z.number(),
    nodeId: z.number(),
    user: z.object({
        uuid: z.string(),
        username: z.string(),
    }),
    node: z.object({
        uuid: z.string(),
        name: z.string(),
        countryCode: z.string().nullable(),
    }),
    report: z.object({
        actionReport: z.object({
            blocked: z.boolean(),
            ip: z.string(),
            blockDuration: z.number(),
            willUnblockAt: z
                .string()
                .datetime({ offset: true, local: true })
                .transform((str) => new Date(str))
                .nullable(),
            userId: z.string(),
            processedAt: z
                .string()
                .datetime({ offset: true, local: true })
                .transform((str) => new Date(str)),
            blockedUrl: z.string().optional(),
            blockedIp: z.string().optional(),
        }),
        xrayReport: XrayWebhookSchema,
    }),
    createdAt: z
        .string()
        .datetime({ offset: true, local: true })
        .transform((str) => new Date(str)),
});

export type BlacklistReportModel = z.infer<typeof BlacklistReportSchema>;