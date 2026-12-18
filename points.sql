
--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5 (Debian 17.5-1.pgdg110+1)
-- Dumped by pg_dump version 17.5 (Debian 17.5-1.pgdg110+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.points DROP CONSTRAINT IF EXISTS points_pkey;
ALTER TABLE IF EXISTS public.points ALTER COLUMN id DROP DEFAULT;
DROP SEQUENCE IF EXISTS public.points_id_seq;
DROP TABLE IF EXISTS public.points;
SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: points; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.points (
    id integer NOT NULL,
    name text,
    image text,
    taille integer[],
    position_ancre numeric[],
    minzoomvisible integer,
    depart boolean,
    point public.geometry(Point,4326)
);


ALTER TABLE public.points OWNER TO postgres;

--
-- Name: points_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.points_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.points_id_seq OWNER TO postgres;

--
-- Name: points_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.points_id_seq OWNED BY public.points.id;


--
-- Name: points id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.points ALTER COLUMN id SET DEFAULT nextval('public.points_id_seq'::regclass);


--
-- Data for Name: points; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.points (id, name, image, taille, position_ancre, minzoomvisible, depart, point) FROM stdin;
1	oeufs	https://goutetqualite.fr/5096-home_default/gros-oeufs-frais-bio-calibre-xl-x6.jpg	{95,95}	{50.05,1.42}	8	t	0101000020E6100000B81E85EB51B8F63F6666666666064940
2	farine	https://www.francine.com/wp-content/uploads/2022/04/2024_03_07-3D_Francine_Farine-Engagee_LabelRouge_1kg-1-e1724941755796.png	{70,95}	{50.45,30.52}	8	t	0101000020E610000085EB51B81E853E409A99999999394940
3	pommes	https://akpenouinternational.com/wp-content/uploads/2025/05/Pomme-removebg-preview.png	{70,70}	{48.85,2.6}	15	t	0101000020E6100000CDCCCCCCCCCC0440CDCCCCCCCC6C4840
4	clé	https://cdn.pixabay.com/photo/2020/03/11/09/40/key-4921576_960_720.png	{70,70}	{48.86,2.32}	15	f	0101000020E61000008FC2F5285C8F0240AE47E17A146E4840
5	crème anglaise	https://lacuisinedegeraldine.fr/wp-content/uploads/2026/02/creme-anglaise-a-la-vanille-32-scaled.jpg	{70,95}	{51.51,-0.09}	8	f	0101000020E61000000AD7A3703D0AB7BFE17A14AE47C14940
\.


--
-- Name: points_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.points_id_seq', 5, true);


--
-- Name: points points_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.points
    ADD CONSTRAINT points_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

