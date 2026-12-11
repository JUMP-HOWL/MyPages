// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "dropdown-touchhub",
              title: "TouchHub",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "https://touchhub2027.github.io/";
              },
            },{id: "dropdown-flexicup",
              title: "FlexiCup",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "http://flexicup.junhaogong.top/";
              },
            },{id: "dropdown-moirétac",
              title: "MoiréTac",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "https://moiretac.junhaogong.top/";
              },
            },{id: "dropdown-ultratac",
              title: "UltraTac",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "https://ultratac.junhaogong.top/";
              },
            },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-started-my-phd-journey-at-tsinghua-sigs-under-the-supervision-of-prof-wenbo-ding",
          title: 'Started my PhD journey at Tsinghua SIGS under the supervision of Prof. Wenbo...',
          description: "",
          section: "News",},{id: "news-our-paper-on-contactless-triboelectric-sensing-was-published-in-advanced-electronic-materials",
          title: 'Our paper on contactless triboelectric sensing was published in Advanced Electronic Materials!',
          description: "",
          section: "News",},{id: "news-i-will-be-visiting-the-united-kingdom-from-march-to-april-2025-for-an-academic-exchange-program-funded-by-tsinghua-university",
          title: 'I will be visiting the United Kingdom from March to April 2025 for...',
          description: "",
          section: "News",},{id: "news-our-paper-ultratac-was-accepted-to-iros-2025-see-you-in-hangzhou",
          title: '🎉 Our paper UltraTac was accepted to IROS 2025! See you in Hangzhou!...',
          description: "",
          section: "News",},{id: "news-our-paper-on-magnetic-field-enhanced-soft-robots-was-published-as-a-cover-article-in-science-advances",
          title: 'Our paper on magnetic field-enhanced soft robots was published as a Cover Article...',
          description: "",
          section: "News",},{id: "news-our-paper-moirétac-was-accepted-to-icra-2026-see-you-in-vienna",
          title: '🎉 Our paper MoiréTac was accepted to ICRA 2026! See you in Vienna!...',
          description: "",
          section: "News",},{id: "news-our-paper-flexicup-has-been-accepted-to-ieee-robotics-and-automation-letters-ral",
          title: 'Our paper FlexiCup has been accepted to IEEE Robotics and Automation Letters (RAL)!🎉...',
          description: "",
          section: "News",},{id: "news-presented-moirétac-at-icra-2026-in-vienna-and-joined-the-sharpa-exhibition-booth-with-in-hand-manipulation-demos",
          title: 'Presented MoiréTac at ICRA 2026 in Vienna, and joined the Sharpa exhibition booth...',
          description: "",
          section: "News",},{id: "news-our-paper-tacauchy-an-fem-framework-for-vision-based-tactile-simulation-was-accepted-to-iros-2026-arxiv",
          title: '🎉 Our paper TaCauchy, an FEM framework for vision-based tactile simulation, was accepted...',
          description: "",
          section: "News",},{id: "news-joined-xspark-ai-in-shenzhen-as-an-intern-working-on-tactile-dexterous-manipulation",
          title: 'Joined Xspark AI in Shenzhen as an intern, working on tactile dexterous manipulation....',
          description: "",
          section: "News",},{id: "news-our-team-won-1st-place-in-the-dexgraspmotion-challenge-at-the-eccv-2026-dexhand-workshop",
          title: '🏆 Our team won 1st place in the DexGraspMotion Challenge at the ECCV...',
          description: "",
          section: "News",},{id: "news-honored-to-receive-the-national-scholarship-for-graduate-students-2026",
          title: 'Honored to receive the National Scholarship for Graduate Students (2026).',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},];
