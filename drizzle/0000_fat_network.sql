CREATE TABLE "User" (
	"id" text PRIMARY KEY NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"name" text,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "User_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "VideoStats" (
	"id" text PRIMARY KEY NOT NULL,
	"videoId" text NOT NULL,
	"views" integer DEFAULT 0 NOT NULL,
	"lastViewedAt" timestamp,
	CONSTRAINT "VideoStats_videoId_unique" UNIQUE("videoId")
);
--> statement-breakpoint
CREATE TABLE "Video" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"originalUrl" text NOT NULL,
	"maskedId" text NOT NULL,
	"title" text,
	"videoType" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL,
	"updatedAt" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "Video_maskedId_unique" UNIQUE("maskedId")
);
--> statement-breakpoint
ALTER TABLE "VideoStats" ADD CONSTRAINT "VideoStats_videoId_Video_id_fk" FOREIGN KEY ("videoId") REFERENCES "public"."Video"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Video" ADD CONSTRAINT "Video_userId_User_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "email_idx" ON "User" USING btree ("email");--> statement-breakpoint
CREATE INDEX "videoId_idx" ON "VideoStats" USING btree ("videoId");--> statement-breakpoint
CREATE INDEX "userId_idx" ON "Video" USING btree ("userId");--> statement-breakpoint
CREATE UNIQUE INDEX "maskedId_idx" ON "Video" USING btree ("maskedId");