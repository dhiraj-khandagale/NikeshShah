import { ExternalLink } from 'lucide-react';
import { YouTubeIcon } from '@/components/common/BrandIcons';
import { useMemo, useState } from 'react';
import { Container } from '@/components/common/Container';
import { Button, ExternalLinkButton } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { SEO } from '@/components/common/SEO';
import { LectureCard } from '@/components/lectures/LectureCard';
import {
  LectureFilters,
  type CategoryFilter,
  type SortOrder,
} from '@/components/lectures/LectureFilters';
import { VideoModal } from '@/components/lectures/VideoModal';
import { PageHero } from '@/components/layout/PageHero';
import { features } from '@/config/site.config';
import { lectures, YOUTUBE_CHANNEL_URL } from '@/data/lectures';
import { getRouteMeta } from '@/utils/seo';
import type { Lecture } from '@/types';

export function LecturesPage() {
  const meta = getRouteMeta('/lectures', features);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [activeLecture, setActiveLecture] = useState<Lecture | null>(null);

  const approvedLectures = useMemo(() => lectures.filter((l) => l.approved), []);

  const filteredLectures = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return approvedLectures
      .filter((lecture) => {
        if (selectedCategory !== 'All' && lecture.category !== selectedCategory) {
          return false;
        }
        if (!query) return true;
        return (
          lecture.title.toLowerCase().includes(query) ||
          lecture.originalTitle.toLowerCase().includes(query) ||
          lecture.category.toLowerCase().includes(query) ||
          lecture.description.toLowerCase().includes(query)
        );
      })
      .sort((a, b) =>
        sortOrder === 'asc' ? a.lectureNumber - b.lectureNumber : b.lectureNumber - a.lectureNumber,
      );
  }, [approvedLectures, searchQuery, selectedCategory, sortOrder]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortOrder('asc');
  };

  return (
    <>
      <SEO title={meta.title} description={meta.description} path="/lectures" />

      <PageHero
        eyebrow="Examination Session: November 2026 & May 2027"
        title="AFM Video Lecture Library"
        description="Explore structured educational lectures covering important CA Final Advanced Financial Management concepts."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Lectures' }]}
      >
        <ExternalLinkButton href={YOUTUBE_CHANNEL_URL} variant="secondary" size="md">
          <YouTubeIcon className="h-4 w-4" />
          <span>Official Channel (@canikeshshah)</span>
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </ExternalLinkButton>
      </PageHero>

      <section className="bg-ivory-50 py-14 sm:py-18">
        <Container>
          <LectureFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
            totalCount={approvedLectures.length}
            filteredCount={filteredLectures.length}
            onReset={handleReset}
          />

          <div className="mt-8">
            {filteredLectures.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredLectures.map((lecture) => (
                  <LectureCard
                    key={lecture.id}
                    lecture={lecture}
                    onSelectLecture={setActiveLecture}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No matching lectures found"
                description="No lectures matched your current search or category filter. Reset the filters to view all available CA Final AFM lectures."
                action={
                  <Button variant="primary" onClick={handleReset}>
                    Reset Filters
                  </Button>
                }
              />
            )}
          </div>
        </Container>
      </section>

      <VideoModal lecture={activeLecture} onClose={() => setActiveLecture(null)} />
    </>
  );
}
