'use client';

import { useRouter, useSearchParams } from 'next/navigation';

export const useStepNavigator = () => {
    const router = useRouter();
    const params = useSearchParams();
    const step = parseInt(params.get('step') || '1');

    const goToStep = (newStep: number) => {
        const query = new URLSearchParams(Array.from(params.entries()));
        query.set('step', newStep.toString());
        router.push(`?${query.toString()}`, { scroll: false });
    };

    return { step, goToStep };
};
