ALTER TABLE "beatwave"."account" DROP CONSTRAINT "account_userId_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."Albuns" DROP CONSTRAINT "Albuns_artist_id_Artists_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."favorites" DROP CONSTRAINT "favorites_id_user_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."favorites" DROP CONSTRAINT "favorites_id_album_Albuns_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."follows" DROP CONSTRAINT "follows_id_following_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."follows" DROP CONSTRAINT "follows_id_follower_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."ratings" DROP CONSTRAINT "ratings_id_album_Albuns_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."ratings" DROP CONSTRAINT "ratings_id_user_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."logs" DROP CONSTRAINT "logs_id_album_Albuns_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."logs" DROP CONSTRAINT "logs_id_user_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."session" DROP CONSTRAINT "session_userId_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."Tracks" DROP CONSTRAINT "Tracks_id_album_Albuns_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."tracks_order" DROP CONSTRAINT "tracks_order_id_album_Albuns_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."tracks_order" DROP CONSTRAINT "tracks_order_id_user_user_id_fk";
--> statement-breakpoint
ALTER TABLE "beatwave"."account" ADD CONSTRAINT "account_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "beatwave"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."Albuns" ADD CONSTRAINT "Albuns_artist_id_Artists_id_fk" FOREIGN KEY ("artist_id") REFERENCES "beatwave"."Artists"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."favorites" ADD CONSTRAINT "favorites_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "beatwave"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."favorites" ADD CONSTRAINT "favorites_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "beatwave"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."follows" ADD CONSTRAINT "follows_id_following_user_id_fk" FOREIGN KEY ("id_following") REFERENCES "beatwave"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."follows" ADD CONSTRAINT "follows_id_follower_user_id_fk" FOREIGN KEY ("id_follower") REFERENCES "beatwave"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."ratings" ADD CONSTRAINT "ratings_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "beatwave"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."ratings" ADD CONSTRAINT "ratings_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "beatwave"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."logs" ADD CONSTRAINT "logs_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "beatwave"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."logs" ADD CONSTRAINT "logs_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "beatwave"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."session" ADD CONSTRAINT "session_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "beatwave"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."Tracks" ADD CONSTRAINT "Tracks_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "beatwave"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."tracks_order" ADD CONSTRAINT "tracks_order_id_album_Albuns_id_fk" FOREIGN KEY ("id_album") REFERENCES "beatwave"."Albuns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "beatwave"."tracks_order" ADD CONSTRAINT "tracks_order_id_user_user_id_fk" FOREIGN KEY ("id_user") REFERENCES "beatwave"."user"("id") ON DELETE no action ON UPDATE no action;