import { Migration } from '@mikro-orm/migrations'

export class Migration20261209000005 extends Migration {
  override async up(): Promise<void> {
    const [{ present }] = await this.execute(`
      select count(*)::int as present from information_schema.tables
      where table_schema = current_schema()
        and table_name in ('chat','customer','discussion','message','project','project_id','reply','review','specialist')`)
    if (present !== 0) {
      if (present !== 9) throw new Error('Cannot adopt incomplete collaboration storage')
      await this.validateExistingSchema()
      return
    }

    this.addSql(`CREATE TYPE project_beginningofwork_enum AS ENUM (
    'soon'
)`)
    this.addSql(`CREATE TYPE project_status_enum AS ENUM (
    'draft',
    'published',
    'selected',
    'performed',
    'completed'
)`)
    this.addSql(`CREATE TYPE reply_status_enum AS ENUM (
    'new',
    'candidate',
    'denied',
    'chosen',
    'rejected',
    'performed',
    'completed'
)`)
    this.addSql(`CREATE TYPE specialist_accounttype_enum AS ENUM (
    'free',
    'pro'
)`)
    this.addSql(`CREATE TYPE specialist_interactionformofwork_enum AS ENUM (
    'company',
    'person'
)`)
    this.addSql(`CREATE TABLE chat (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "customerId" character varying NOT NULL,
    "specialistId" character varying NOT NULL,
    "discussionId" character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
)`)
    this.addSql(`CREATE TABLE customer (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "openProjects" integer DEFAULT 0 NOT NULL,
    "completedProjects" integer DEFAULT 0 NOT NULL
)`)
    this.addSql(`CREATE TABLE discussion (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "specialistId" character varying NOT NULL,
    "customerId" character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
)`)
    this.addSql(`CREATE TABLE message (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "authorId" character varying NOT NULL,
    content text NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "discussionId" uuid,
    "sendDate" timestamp without time zone,
    read boolean DEFAULT false NOT NULL
)`)
    this.addSql(`CREATE TABLE project (
    id character varying NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "customerId" character varying NOT NULL,
    name character varying NOT NULL,
    "categoryId" character varying NOT NULL,
    budget integer NOT NULL,
    "legalEntitiesOnly" boolean NOT NULL,
    "beginningOfWork" project_beginningofwork_enum,
    description character varying,
    photos text NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "addressFormatted" character varying,
    worksheet text DEFAULT '{}'::text NOT NULL,
    status project_status_enum DEFAULT 'draft'::project_status_enum NOT NULL,
    "selectedReplyId" character varying,
    "replyCount" integer DEFAULT 0 NOT NULL,
    "publicationDate" timestamp without time zone
)`)
    this.addSql(`CREATE TABLE project_id (
    id integer NOT NULL
)`)
    this.addSql(`CREATE SEQUENCE project_id_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1`)
    this.addSql(`ALTER SEQUENCE project_id_id_seq OWNED BY project_id.id`)
    this.addSql(`CREATE TABLE reply (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "projectId" character varying NOT NULL,
    "specialistId" character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "discussionId" uuid NOT NULL,
    status reply_status_enum DEFAULT 'new'::reply_status_enum NOT NULL
)`)
    this.addSql(`CREATE TABLE review (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    "projectId" character varying NOT NULL,
    "replyId" character varying NOT NULL,
    "customerId" character varying NOT NULL,
    "specialistId" character varying NOT NULL,
    rating integer NOT NULL,
    comment character varying NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL
)`)
    this.addSql(`CREATE TABLE specialist (
    id uuid NOT NULL,
    version integer DEFAULT 0 NOT NULL,
    description character varying,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp without time zone DEFAULT now() NOT NULL,
    "specialisationMain" text,
    "specialisationAdditional" text,
    "interactionFormofwork" specialist_interactionformofwork_enum DEFAULT 'person'::specialist_interactionformofwork_enum NOT NULL,
    "interactionNumberofemployees" character varying,
    "interactionName" character varying,
    rating integer DEFAULT 0 NOT NULL,
    "reviewCount" integer DEFAULT 0 NOT NULL,
    "completedProjects" integer DEFAULT 0 NOT NULL,
    "accountType" specialist_accounttype_enum DEFAULT 'free'::specialist_accounttype_enum NOT NULL,
    "accountStat" jsonb DEFAULT '{}'::jsonb NOT NULL
)`)
    this.addSql(
      `ALTER TABLE ONLY project_id ALTER COLUMN id SET DEFAULT nextval('project_id_id_seq'::regclass)`
    )
    this.addSql(`ALTER TABLE ONLY review
    ADD CONSTRAINT "PK_2e4299a343a81574217255c00ca" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY specialist
    ADD CONSTRAINT "PK_461a4a90df7daf980d8b79bc3ce" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY project
    ADD CONSTRAINT "PK_4d68b1358bb5b766d3e78f32f57" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY reply
    ADD CONSTRAINT "PK_94fa9017051b40a71e000a2aff9" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY chat
    ADD CONSTRAINT "PK_9d0b2ba74336710fd31154738a5" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY customer
    ADD CONSTRAINT "PK_a7a13f4cacb744524e44dfdad32" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY discussion
    ADD CONSTRAINT "PK_b93169eb129e530c6a4c3b9fda1" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY message
    ADD CONSTRAINT "PK_ba01f0a3e0123651915008bc578" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY project_id
    ADD CONSTRAINT "PK_bae247b87502ad7bc261680b970" PRIMARY KEY (id)`)
    this.addSql(`ALTER TABLE ONLY reply
    ADD CONSTRAINT "UQ_ce39c81273f7bd674f97a9df256" UNIQUE ("discussionId")`)
    this.addSql(
      `CREATE UNIQUE INDEX "IDX_39a03911c3037819e2db3919fc" ON reply USING btree ("projectId", "specialistId")`
    )
    this.addSql(
      `CREATE UNIQUE INDEX "IDX_c4a38c3ae146ecc147b34cdd58" ON chat USING btree ("customerId", "specialistId")`
    )
    this.addSql(`ALTER TABLE ONLY message
    ADD CONSTRAINT "FK_012835a940247dbfa40cee56206" FOREIGN KEY ("discussionId") REFERENCES discussion(id)`)
    this.addSql(`ALTER TABLE ONLY reply
    ADD CONSTRAINT "FK_ce39c81273f7bd674f97a9df256" FOREIGN KEY ("discussionId") REFERENCES discussion(id)`)
  }

  private async validateExistingSchema(): Promise<void> {
    const missing = await this.execute(`
      select expected.table_name, expected.column_name
      from (values
        ('chat', 'id', 'uuid'),
        ('chat', 'version', 'int4'),
        ('chat', 'customerId', 'varchar'),
        ('chat', 'specialistId', 'varchar'),
        ('chat', 'discussionId', 'varchar'),
        ('chat', 'createdAt', 'timestamp'),
        ('chat', 'updatedAt', 'timestamp'),
        ('customer', 'id', 'uuid'),
        ('customer', 'version', 'int4'),
        ('customer', 'createdAt', 'timestamp'),
        ('customer', 'updatedAt', 'timestamp'),
        ('customer', 'openProjects', 'int4'),
        ('customer', 'completedProjects', 'int4'),
        ('discussion', 'id', 'uuid'),
        ('discussion', 'version', 'int4'),
        ('discussion', 'specialistId', 'varchar'),
        ('discussion', 'customerId', 'varchar'),
        ('discussion', 'createdAt', 'timestamp'),
        ('discussion', 'updatedAt', 'timestamp'),
        ('message', 'id', 'uuid'),
        ('message', 'version', 'int4'),
        ('message', 'authorId', 'varchar'),
        ('message', 'content', 'text'),
        ('message', 'createdAt', 'timestamp'),
        ('message', 'updatedAt', 'timestamp'),
        ('message', 'discussionId', 'uuid'),
        ('message', 'sendDate', 'timestamp'),
        ('message', 'read', 'bool'),
        ('project', 'id', 'varchar'),
        ('project', 'version', 'int4'),
        ('project', 'customerId', 'varchar'),
        ('project', 'name', 'varchar'),
        ('project', 'categoryId', 'varchar'),
        ('project', 'budget', 'int4'),
        ('project', 'legalEntitiesOnly', 'bool'),
        ('project', 'beginningOfWork', 'project_beginningofwork_enum'),
        ('project', 'description', 'varchar'),
        ('project', 'photos', 'text'),
        ('project', 'createdAt', 'timestamp'),
        ('project', 'updatedAt', 'timestamp'),
        ('project', 'addressFormatted', 'varchar'),
        ('project', 'worksheet', 'text'),
        ('project', 'status', 'project_status_enum'),
        ('project', 'selectedReplyId', 'varchar'),
        ('project', 'replyCount', 'int4'),
        ('project', 'publicationDate', 'timestamp'),
        ('project_id', 'id', 'int4'),
        ('reply', 'id', 'uuid'),
        ('reply', 'version', 'int4'),
        ('reply', 'projectId', 'varchar'),
        ('reply', 'specialistId', 'varchar'),
        ('reply', 'createdAt', 'timestamp'),
        ('reply', 'updatedAt', 'timestamp'),
        ('reply', 'discussionId', 'uuid'),
        ('reply', 'status', 'reply_status_enum'),
        ('review', 'id', 'uuid'),
        ('review', 'version', 'int4'),
        ('review', 'projectId', 'varchar'),
        ('review', 'replyId', 'varchar'),
        ('review', 'customerId', 'varchar'),
        ('review', 'specialistId', 'varchar'),
        ('review', 'rating', 'int4'),
        ('review', 'comment', 'varchar'),
        ('review', 'createdAt', 'timestamp'),
        ('review', 'updatedAt', 'timestamp'),
        ('specialist', 'id', 'uuid'),
        ('specialist', 'version', 'int4'),
        ('specialist', 'description', 'varchar'),
        ('specialist', 'createdAt', 'timestamp'),
        ('specialist', 'updatedAt', 'timestamp'),
        ('specialist', 'specialisationMain', 'text'),
        ('specialist', 'specialisationAdditional', 'text'),
        ('specialist', 'interactionFormofwork', 'specialist_interactionformofwork_enum'),
        ('specialist', 'interactionNumberofemployees', 'varchar'),
        ('specialist', 'interactionName', 'varchar'),
        ('specialist', 'rating', 'int4'),
        ('specialist', 'reviewCount', 'int4'),
        ('specialist', 'completedProjects', 'int4'),
        ('specialist', 'accountType', 'specialist_accounttype_enum'),
        ('specialist', 'accountStat', 'jsonb')
      ) as expected(table_name, column_name, udt_name)
      where not exists (
        select 1 from information_schema.columns c
        where c.table_schema = current_schema() and c.table_name = expected.table_name
          and c.column_name = expected.column_name and c.udt_name = expected.udt_name
      )`)
    if (missing.length) {
      throw new Error(
        `Incompatible collaboration column: ${missing[0].table_name}.${missing[0].column_name}`
      )
    }
  }
}
