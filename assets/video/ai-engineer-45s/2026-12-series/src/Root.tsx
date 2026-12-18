import React from 'react';
import {Composition} from 'remotion';
import {EpisodeProps, EpisodeVideo} from './Episode';
import {EPISODES, framesOf} from './episodes';
import {FPS, H, W} from './theme';

export const RemotionRoot: React.FC = () => (
  <>
    {EPISODES.flatMap((ep) =>
      (['zh', 'en'] as const).map((lang) => (
        <Composition
          key={`${ep.id}-${lang}`}
          id={`${ep.id}-${lang}`}
          component={EpisodeVideo}
          width={W}
          height={H}
          fps={FPS}
          durationInFrames={framesOf(ep, lang)}
          defaultProps={{episodeId: ep.id, lang} satisfies EpisodeProps}
        />
      )),
    )}
  </>
);
