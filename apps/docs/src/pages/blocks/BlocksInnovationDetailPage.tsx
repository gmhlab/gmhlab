import { useParams } from "react-router";
import { InnovationDetailPage } from "@gmhlab/blocks";

import {
  INNOVATION_DETAILS,
  PUBLICATIONS,
  TEAM,
} from "../../fixtures/sample-content";
import { DemoFrame } from "./DemoFrame";
import { MissingDetail } from "./MissingDetail";

/**
 * The innovation detail page. Same record-driven shape as the project detail
 * page, different document: a project page argues that a study is well
 * designed, this one answers what the thing is, how it works, who runs it,
 * what the evidence is, and how to adopt it.
 */
export function BlocksInnovationDetailPage() {
  const { slug = "" } = useParams();
  const detail = INNOVATION_DETAILS[slug];

  /* Reachable only by typing a URL: the index links ATLAS alone, which is
     `detailSlugs` doing its job. */
  if (!detail) {
    return (
      <MissingDetail
        slug={slug}
        kind="innovation"
        indexPath="/blocks/innovations"
      />
    );
  }

  return (
    <DemoFrame
      component="InnovationDetailPage"
      blurb="One continuous navy page, headed by the reader's own questions: what it is, how to use it, what's in it, where it runs, how it was tested, what builds on it. Every section is conditional on its data, and at most five publications are listed."
      props={`<InnovationDetailPage
  basePath="/blocks/innovations"
  detail={INNOVATION_DETAILS[slug]}
  homeHref="/blocks"
  indexLabel="Innovations"
  people={TEAM}
  publications={PUBLICATIONS}
  publicationsHref="/blocks/publications"
  teamHref="/blocks/team"
/>`}
    >
      <InnovationDetailPage
        basePath="/blocks/innovations"
        detail={detail}
        homeHref="/blocks"
        indexLabel="Innovations"
        people={TEAM}
        publications={PUBLICATIONS}
        publicationsHref="/blocks/publications"
        teamHref="/blocks/team"
      />
    </DemoFrame>
  );
}
