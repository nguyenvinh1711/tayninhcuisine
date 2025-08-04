CREATE TABLE "customers" (
	"id" serial PRIMARY KEY NOT NULL,
	"firstName" varchar(255) NOT NULL,
	"lastName" varchar(255) NOT NULL,
	"phone" varchar NOT NULL,
	"email" varchar(255) NOT NULL,
	"address1" varchar NOT NULL,
	"address2" varchar NOT NULL,
	"city" varchar NOT NULL,
	"state" varchar(2) NOT NULL,
	"zip" varchar(7) NOT NULL,
	"country" varchar NOT NULL,
	"notes" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "customers_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" serial PRIMARY KEY NOT NULL,
	"customer_id" integer NOT NULL,
	"status" varchar DEFAULT 'pending' NOT NULL,
	"payment_link" varchar NOT NULL,
	"notes" text NOT NULL,
	"items" jsonb[] DEFAULT '{"{\"id\":\"1\",\"name\":\"test\",\"priceId\":\"1\",\"quantity\":1}"}' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE no action ON UPDATE no action;