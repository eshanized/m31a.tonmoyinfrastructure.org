import OpengraphImage from '../opengraph-image';

export const dynamic = 'force-static';

export async function GET() {
  return OpengraphImage();
}
