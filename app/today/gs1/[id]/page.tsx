import MyModal from '@/components/MyModal';

type ArticleType = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
};

type ArticlesType = ArticleType[];

const articles: ArticlesType = [
  {
    id: '90f0e25d-3595-47a4-8689-acf131beae41',
    title: 'India reports a record 93% DPT3 immunisation coverage in 2022: WHO',
    subtitle: 'The Enduring India-France Partnership: A Study in Geopolitics',
    image: '/assets/article-imag1.svg',
    link: `today/gs1/90f0e25d-3595-47a4-8689-acf131beae41`,
  },
  {
    id: '106faf63-1c39-4008-855e-6a94659eea68',
    title:
      "Kerala's Railway Rollercoaster: A Tale of Tracks, Activists, and Hilarious Hijinks!",
    subtitle: '',
    image: '/assets/article-imag2.svg',
    link: `today/gs1/106faf63-1c39-4008-855e-6a94659eea68`,
  },
  {
    id: '2dd4d222-bae1-428b-84cc-989dfabed560',
    title: 'UKs illegal migration Bill on its way to becoming law',
    subtitle: '',
    image: '/assets/article-imag3.svg',
    link: `today/gs1/2dd4d222-bae1-428b-84cc-989dfabed560`,
  },
  {
    id: '80211530-618f-412a-a2c3-088deafde0b9',
    title: 'India, France and what keeps their ties ticking',
    subtitle: 'The Enduring India-France Partnership: A Study in Geopolitics',
    image: '/assets/article-imag4.svg',
    link: `today/gs1/80211530-618f-412a-a2c3-088deafde0b9`,
  },
  {
    id: 'f837f37f-c4a7-4fda-aecd-1e39c625ef36',
    title:
      'Online content creators and directors flag issues hurting business Experts say blocking orders of MIB lack appropriate reasoning',
    subtitle: 'The Enduring India-France Partnership: A Study in Geopolitics',
    image: '/assets/article-imag5.svg',
    link: `today/gs1/2dd4d222-bae1-428b-84cc-989dfabed560`,
  },
  {
    id: '1795e9f4-adfd-43df-91f6-27fd7bb90117',
    title: 'A push for GM mustard disregarding science, the law',
    subtitle:
      'Battle in Indian Supreme Court over Genetically Modified Mustard: Examining GM Crops and Concerns',
    image: '/assets/article-imag6.svg',
    link: `today/gs1/1795e9f4-adfd-43df-91f6-27fd7bb90117`,
  },
];

export default function TodayPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: any;
}) {
  const { id } = params;

  const article = articles.find((article) => article.id === id);

  if (article === undefined) {
    return <div>Article not found</div>;
  }

  return (
    <div className={''}>
      <h1>TodayPage</h1>

      <MyModal article={article} />
    </div>
  );
}
