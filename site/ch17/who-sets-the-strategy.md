---
title: "Who Sets the Strategy?"
description: "Ai đặt ra chiến lược?"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đánh giá trước</span><span class=\"nav-en\">Assessment First</span></span>"
  link: "/ch17/assessment-first"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kết luận</span><span class=\"nav-en\">Conclusion</span></span>"
  link: "/ch17/conclusion"
---

<BiHeading anchor="who-sets-the-strategy" en="Who Sets the Strategy?" vi="Ai đặt ra chiến lược?" />

<Parallel>
<template #en>

Traditionally, architecture is handed down, created before application development begins, by a team that has more power in the organization than the application development team. But it doesn't have to be that way. That way doesn't usually work very well.

</template>
<template #vi>

Theo truyền thống, kiến trúc được truyền xuống từ trên — được tạo ra trước khi phát triển ứng dụng bắt đầu, bởi một nhóm có nhiều quyền lực hơn trong tổ chức so với nhóm phát triển ứng dụng. Nhưng không nhất thiết phải như vậy. Và thực tế cách đó thường không hoạt động tốt.

</template>
</Parallel>

<Parallel>
<template #en>

Strategic design, by definition, must apply across the project. There are many ways to organize a project, and I don't want to be too prescriptive. However, for any decision-making process to be effective, some fundamentals are required.

</template>
<template #vi>

Thiết kế chiến lược, theo định nghĩa, phải áp dụng xuyên suốt toàn dự án. Có nhiều cách tổ chức dự án, và tôi không muốn quá áp đặt. Tuy nhiên, để bất kỳ quy trình ra quyết định nào có hiệu quả, một số yếu tố cơ bản là bắt buộc.

</template>
</Parallel>

<Parallel>
<template #en>

First, let's take a quick look at two styles that I've seen provide some value in practice (thus ignoring the old "wisdom-from-onhigh" style).

</template>
<template #vi>

Trước tiên, hãy xem qua hai phong cách mà tôi thấy có giá trị thực tế (bỏ qua kiểu "trí tuệ từ trên cao" cũ kỹ).

</template>
</Parallel>

<BiHeading anchor="who-sets-the-strategy-s1" en="Emergent Structure from Application Development" vi="Cấu trúc nổi sinh từ phát triển ứng dụng" />

<Parallel>
<template #en>

A self-disciplined team made up of very good communicators can operate without central authority and follow EVOLVING ORDER to arrive at a shared set of principles, so that order grows organically, not by fiat.

</template>
<template #vi>

Một nhóm tự kỷ luật gồm những người giao tiếp rất tốt có thể hoạt động mà không cần thẩm quyền trung tâm, tuân theo EVOLVING ORDER để đạt được một tập hợp nguyên tắc chung, để trật tự phát triển tự nhiên chứ không phải do mệnh lệnh.

</template>
</Parallel>

<Parallel>
<template #en>

This is the typical model for an Extreme Programming team. In theory, the structure may emerge completely spontaneously from the insight of any programming pair. More often, having an individual or a subset of the team with some oversight responsibility for large-scale structure helps keep the structure unified. This approach works well particularly if such an informal leader is a hands-on developer-an arbiter and communicator, and not the sole source of ideas. On the Extreme Programming teams I have seen, such strategic design leadership seems to have emerged spontaneously, often in the person of the coach. Whoever this natural leader is, he or she is still a member of the development team. It follows that the development team must have at least a few people of the caliber to make design decisions that are going to affect the whole project.

</template>
<template #vi>

Đây là mô hình điển hình của một nhóm Extreme Programming. Về lý thuyết, cấu trúc có thể nổi sinh hoàn toàn tự phát từ cái nhìn sâu sắc của bất kỳ cặp lập trình viên nào. Thực tế hơn, việc có một cá nhân hoặc một nhóm nhỏ trong đội chịu trách nhiệm giám sát *cấu trúc quy mô lớn* sẽ giúp duy trì sự thống nhất của cấu trúc. Cách tiếp cận này hoạt động tốt, đặc biệt khi người lãnh đạo không chính thức đó là một lập trình viên thực chiến — một người phân xử và giao tiếp, chứ không phải nguồn ý tưởng duy nhất. Trên các nhóm Extreme Programming mà tôi đã thấy, sự lãnh đạo thiết kế chiến lược như vậy dường như nổi sinh tự phát, thường là ở vai trò của người huấn luyện (coach). Dù người lãnh đạo tự nhiên đó là ai, họ vẫn là thành viên của nhóm phát triển. Từ đó suy ra rằng nhóm phát triển phải có ít nhất vài người đủ tầm để đưa ra các quyết định thiết kế ảnh hưởng đến toàn bộ dự án.

</template>
</Parallel>

<Parallel>
<template #en>

When a large-scale structure spans multiple teams, closely affiliated teams may begin to collaborate informally. In such a situation, each application team still makes the discoveries that lead to the idea for a large-scale structure, but then particular options are discussed by the informal committee, made up of representatives of the various teams. After assessing the impact of the design, participants may decide to adopt it, modify it, or leave it on the table. The teams attempt to move together in this loose affiliation. This arrangement can work when there are relatively few teams, when they are all committed to coordinating with each other, when their design capabilities are comparable, and when their structural needs are similar enough to be met by a single large-scale structure.

</template>
<template #vi>

Khi một *cấu trúc quy mô lớn* trải dài qua nhiều nhóm, các nhóm có liên kết chặt chẽ có thể bắt đầu cộng tác không chính thức. Trong tình huống đó, mỗi nhóm ứng dụng vẫn tự khám phá những ý tưởng dẫn đến *cấu trúc quy mô lớn*, nhưng các phương án cụ thể được thảo luận bởi một ủy ban không chính thức gồm đại diện của các nhóm. Sau khi *đánh giá* tác động của thiết kế, các thành viên có thể quyết định chấp nhận, sửa đổi, hoặc gác lại. Các nhóm cố gắng tiến cùng nhau trong liên kết lỏng lẻo này. Cách sắp xếp này có thể hoạt động khi số lượng nhóm tương đối ít, khi tất cả đều cam kết phối hợp với nhau, khi năng lực thiết kế của họ tương đương nhau, và khi nhu cầu về cấu trúc của họ đủ tương đồng để một *cấu trúc quy mô lớn* duy nhất đáp ứng được.

</template>
</Parallel>

<BiHeading anchor="who-sets-the-strategy-s2" en="A Customer-Focused Architecture Team" vi="Nhóm kiến trúc hướng đến người dùng" />

<Parallel>
<template #en>

When a strategy will be shared among several teams, some centralization of decision making does seem attractive. The failed model of the ivory tower architect is not the only possibility. An architecture team can act as a peer with various application teams, helping to coordinate and harmonize their large-scale structures as well as BOUNDED CONTEXT boundaries and other cross-team technical issues. To be useful in this, they must have a mind set that emphasizes application development.

</template>
<template #vi>

Khi một *chiến lược* được chia sẻ giữa nhiều nhóm, việc tập trung hóa một phần việc ra quyết định trông có vẻ hấp dẫn. Mô hình thất bại của kiến trúc sư trong "tháp ngà" không phải là lựa chọn duy nhất. Một nhóm kiến trúc có thể hành động như người đồng đẳng với các nhóm ứng dụng khác nhau, giúp phối hợp và hài hòa các *cấu trúc quy mô lớn* của họ cũng như ranh giới bounded context và các vấn đề kỹ thuật liên nhóm khác. Để hữu ích trong vai trò này, họ phải có tư duy đặt trọng tâm vào phát triển ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

On an organization chart, this team may look just like the traditional architecture team, but it is actually different in every activity. Team members are true collaborators with development, discovering patterns along with the developers, experimenting with various teams to reach distillations, and getting their hands dirty.

</template>
<template #vi>

Trên sơ đồ tổ chức, nhóm này có thể trông giống hệt nhóm kiến trúc truyền thống, nhưng thực ra mọi hoạt động đều khác biệt. Các thành viên là những cộng tác viên thực sự trong quá trình phát triển, cùng các lập trình viên khám phá pattern, thử nghiệm với nhiều nhóm để đạt đến sự *chưng cất*, và trực tiếp lăn vào làm.

</template>
</Parallel>

<Parallel>
<template #en>

I have seen this scenario a couple of times, when a project ends up with a lead architect who does most of the things on the following list.

</template>
<template #vi>

Tôi đã thấy tình huống này vài lần, khi một dự án có được một kiến trúc sư trưởng thực hiện hầu hết những điều trong danh sách dưới đây.

</template>
</Parallel>

<BiHeading anchor="who-sets-the-strategy-s3" en="Six Essentials for Strategic Design Decision Making" vi="Sáu yếu tố thiết yếu trong ra quyết định thiết kế chiến lược" />

<Parallel>
<template #en>

Decisions must reach the entire team.

</template>
<template #vi>

Các quyết định phải đến được với toàn bộ nhóm.

</template>
</Parallel>

<Parallel>
<template #en>

Obviously, if everyone doesn't know the strategy and follow it, it is irrelevant. This requirement leads people to organize around centralized architecture teams with official "authority"-so that the same rules will be applied everywhere. Ironically, ivory tower architects are often ignored or bypassed. Developers have no choice when the architects' lack of feedback from hands-on attempts to apply their own rules to real applications results in impractical schemes.

</template>
<template #vi>

Rõ ràng, nếu không phải tất cả mọi người đều biết *chiến lược* và tuân theo nó, thì *chiến lược* đó trở nên vô nghĩa. Yêu cầu này dẫn người ta đến việc tổ chức xung quanh các nhóm kiến trúc tập trung với "thẩm quyền" chính thức — để các quy tắc tương tự được áp dụng ở khắp nơi. Thật mỉa mai, các kiến trúc sư trong "tháp ngà" thường bị bỏ qua hoặc né tránh. Các lập trình viên không còn lựa chọn khi việc thiếu phản hồi thực tế từ quá trình áp dụng quy tắc của kiến trúc sư vào các ứng dụng thực tế dẫn đến những phương án không khả thi.

</template>
</Parallel>

<Parallel>
<template #en>

On a project with very good communication, a strategic design that emerges from the application team may actually reach everyone more effectively. The strategy will be relevant, and it will have the authority that attaches to intelligent community decisions.

</template>
<template #vi>

Trong một dự án có giao tiếp rất tốt, một thiết kế chiến lược nổi sinh từ nhóm ứng dụng thực ra có thể đến với mọi người hiệu quả hơn. *Chiến lược* sẽ sát với thực tế, và nó sẽ mang theo thẩm quyền gắn liền với những quyết định cộng đồng sáng suốt.

</template>
</Parallel>

<Parallel>
<template #en>

Whatever the system, be less concerned with the authority bestowed by management than with the actual relationship the developers have with the strategy.

</template>
<template #vi>

Dù cơ chế nào được áp dụng, hãy ít quan tâm đến thẩm quyền do ban quản lý trao hơn là mối quan hệ thực sự mà các lập trình viên có với *chiến lược* đó.

</template>
</Parallel>

<Parallel>
<template #en>

Creating an organizing principle, large-scale structure, or distillation of such subtlety requires a really deep understanding of the needs of the project and the concepts of the domain. The only people who have that depth of knowledge are the members of the application development team. This explains why application architectures created by architecture teams are so seldom helpful, despite the undeniable talent of many of the architects.

</template>
<template #vi>

Tạo ra một nguyên tắc tổ chức, một cấu trúc quy mô lớn, hay một sự chưng cất tinh tế đến thế đòi hỏi sự hiểu biết thật sâu về nhu cầu của dự án và các khái niệm của domain. Những người duy nhất có độ sâu kiến thức ấy là các thành viên của nhóm phát triển ứng dụng. Điều này giải thích tại sao các kiến trúc ứng dụng do các nhóm kiến trúc tạo ra lại hiếm khi hữu ích đến vậy, bất kể tài năng không thể chối cãi của nhiều kiến trúc sư.

</template>
</Parallel>

<Parallel>
<template #en>

Unlike technical infrastructure and architectures, strategic design does not itself involve writing a lot of code, although it influences all development. What it does require is involvement with the application development teams. An experienced architect may be able to listen to ideas coming from various teams and facilitate the development of a generalized solution.

</template>
<template #vi>

Khác với hạ tầng và kiến trúc kỹ thuật, thiết kế chiến lược tự nó không đòi viết nhiều code, dù nó ảnh hưởng đến toàn bộ việc phát triển. Điều nó đòi là sự tham gia vào các nhóm phát triển ứng dụng. Một kiến trúc sư giàu kinh nghiệm có thể lắng nghe ý tưởng đến từ nhiều nhóm và xúc tiến việc phát triển một giải pháp tổng quát.

</template>
</Parallel>

<Parallel>
<template #en>

One technical architecture team I worked with actually circulated its own members through the various application development teams that were attempting to use its framework. This rotation pulled into the architecture team the hands-on experience of the challenges facing the developers, while it simultaneously transferred the knowledge of how to apply the subtleties of the framework. Strategic design has this same need of a tight feedback loop.

</template>
<template #vi>

Một nhóm kiến trúc kỹ thuật mà tôi từng cộng tác thực tế đã luân chuyển chính các thành viên của mình qua các nhóm phát triển ứng dụng đang cố dùng framework của họ. Sự luân chuyển này kéo vào nhóm kiến trúc kinh nghiệm thực tay về các thử thách mà developer đối mặt, đồng thời chuyển giao cách áp dụng những nét tinh tế của framework. Thiết kế chiến lược cũng cần một vòng phản hồi chặt như vậy.

</template>
</Parallel>

<Parallel>
<template #en>

**The plan must allow for evolution.**

</template>
<template #vi>

**Kế hoạch phải cho phép tiến hóa.**

</template>
</Parallel>

<Parallel>
<template #en>

Effective software development is a highly dynamic process. When the highest level of decisions is set in stone, the team has fewer options when it must respond to change. EVOLVING ORDER avoids this trap by emphasizing ongoing change to the large-scale structure in response to deepening insight.

</template>
<template #vi>

Phát triển phần mềm hiệu quả là một quá trình hết sức động. Khi tầng quyết định cao nhất bị khắc vào đá, nhóm có ít lựa chọn hơn khi buộc phải ứng phó với thay đổi. EVOLVING ORDER tránh bẫy này bằng cách nhấn mạnh sự thay đổi liên tục của cấu trúc quy mô lớn đáp ứng sự hiểu biết ngày càng sâu.

</template>
</Parallel>

<Parallel>
<template #en>

When too many design decisions are preordained, the development team can be hobbled, without the flexibility to solve the problems they are charged with. So, while a harmonizing principle can be valuable, it must grow and change with the ongoing life of the development project, and it must not take too much power away from the application developers, whose job is hard enough as it is.

</template>
<template #vi>

Khi quá nhiều quyết định thiết kế bị định sẵn, nhóm phát triển có thể bị trói chân, mất tính linh hoạt để giải quyết chính những bài toán được giao. Vì vậy, dù một nguyên tắc hài hòa có thể quý, nó phải lớn lên và thay đổi cùng cuộc sống liên tục của dự án phát triển, và nó không được tước quá nhiều quyền lực khỏi các developer ứng dụng — những người mà công việc đã đủ khó rồi.

</template>
</Parallel>

<Parallel>
<template #en>

With strong feedback, innovations emerge as obstacles are encountered in building applications and as unexpected opportunities are discovered.

</template>
<template #vi>

Với phản hồi mạnh, các cải tiến nổi sinh khi vấp chướng ngại trong khi dựng ứng dụng và khi khám phá những cơ hội bất ngờ.

</template>
</Parallel>

<Parallel>
<template #en>

Architecture teams must not siphon off all the best and brightest.

</template>
<template #vi>

Các nhóm kiến trúc không được rút cạn hết những người giỏi và sáng nhất.

</template>
</Parallel>

<Parallel>
<template #en>

Design at this level calls for sophistication that is probably in short supply. Managers tend to move the most technically talented developers into architecture teams and infrastructure teams, because they want to leverage the skills of these advanced designers. For their part, the developers are attracted to the opportunity to have a broader impact or to work on "more interesting" problems. And there is prestige attached to being a member of an elite team.

</template>
<template #vi>

Thiết kế ở tầng này cần mức độ tinh tế mà nhiều khi là hàng khan hiếm. Các quản lý có xu hướng chuyển những developer tài năng kỹ thuật nhất vào nhóm kiến trúc và nhóm hạ tầng, vì họ muốn tận dụng năng lực của những nhà thiết kế cấp cao này. Về phía mình, các developer bị hấp dẫn bởi cơ hội tác động rộng hơn hoặc làm các bài toán "thú vị hơn". Và việc là thành viên một đội tinh nhuệ cũng mang lại thể diện.

</template>
</Parallel>

<Parallel>
<template #en>

These forces often leave behind only the least technically sophisticated developers to actually build applications. But building good applications takes design skill; this is a setup for failure. Even if a strategy team creates a great strategic design, the application team won't have the design sophistication to follow it.

</template>
<template #vi>

Các lực này thường để lại đúng những developer kém tinh tế kỹ thuật nhất để thực sự dựng ứng dụng. Nhưng dựng ứng dụng tốt cần kỹ năng thiết kế; đây là công thức cho thất bại. Ngay cả khi một nhóm chiến lược tạo ra một thiết kế chiến lược xuất sắc, nhóm ứng dụng cũng sẽ không có độ tinh tế thiết kế để theo nổi nó.

</template>
</Parallel>

<Parallel>
<template #en>

Conversely, such teams almost never include the developer who perhaps has weaker design skills but who has the most extensive experience in the domain. Strategic design is not a purely technical task; cutting themselves off from developers with deep domain knowledge hobbles the architects' efforts further. And domain experts are needed too.

</template>
<template #vi>

Ngược lại, những nhóm đó gần như không bao gồm developer mà có lẽ kỹ năng thiết kế yếu hơn nhưng lại có kinh nghiệm domain phong phú nhất. Thiết kế chiến lược không phải nhiệm vụ thuần kỹ thuật; việc tự cắt khỏi những developer có kiến thức domain sâu càng làm què thêm nỗ lực của kiến trúc sư. Và các chuyên gia domain cũng cần có mặt.

</template>
</Parallel>

<Parallel>
<template #en>

It is essential to have strong designers on all application teams. It is essential to have domain knowledge on any team attempting strategic design. It may simply be necessary to hire more advanced designers. It may help to keep architecture teams part-time. I'm sure there are many ways that work, but any effective strategy team has to have as a partner an effective application team.

</template>
<template #vi>

Việc có những nhà thiết kế mạnh ở mọi nhóm ứng dụng là thiết yếu. Việc có kiến thức domain trong bất kỳ nhóm nào thử thiết kế chiến lược là thiết yếu. Có khi đơn giản phải tuyển thêm nhà thiết kế trình độ cao hơn. Có thể hữu ích nếu giữ các nhóm kiến trúc làm bán thời gian. Tôi chắc có nhiều cách chạy được, nhưng bất kỳ nhóm chiến lược hiệu quả nào cũng phải có một nhóm ứng dụng hiệu quả làm đối tác.

</template>
</Parallel>

<Parallel>
<template #en>

**Strategic design requires minimalism and humility.**

</template>
<template #vi>

**Thiết kế chiến lược đòi tính tối giản và sự khiêm tốn.**

</template>
</Parallel>

<Parallel>
<template #en>

Distillation and minimalism are essential to any good design work, but minimalism is even more critical for strategic design. Even the slightest ill fit has a terrible potential for getting in the way. Separate architecture teams have to be especially careful because they have less feel for the obstacles they might be placing in front of application teams. At the same time, the architects' enthusiasm for their primary responsibility makes them more likely to get carried away. I've seen this phenomenon many times, and I've even done it. One good idea leads to another, and we end up with an overbuilt architecture that is counterproductive.

</template>
<template #vi>

Chưng cất và tối giản là thiết yếu với mọi công việc thiết kế tốt, nhưng tối giản còn quyết định hơn với thiết kế chiến lược. Ngay cả một chút lệch khớp nhỏ nhất cũng có tiềm năng chặn đường khủng khiếp. Các nhóm kiến trúc tách biệt phải đặc biệt cẩn trọng vì họ ít cảm nhận hơn về những chướng ngại họ có thể đặt trước các nhóm ứng dụng. Đồng thời, nhiệt huyết với trách nhiệm chính khiến kiến trúc sư dễ bị cuốn theo. Tôi đã thấy hiện tượng này nhiều lần, và thậm chí tôi từng làm thế. Một ý tưởng hay dẫn tới một ý tưởng khác, và ta kết thúc với một kiến trúc xây quá mức, phản tác dụng.

</template>
</Parallel>

<Parallel>
<template #en>

Instead, we have to discipline ourselves to produce organizing principles and core models that are pared down to contain nothing that does not significantly improve the clarity of the design. The truth is, almost everything gets in the way of something, so each element had better be worth it. Realizing that your best idea is likely to get in somebody's way takes humility.

</template>
<template #vi>

Thay vào đó, chúng ta phải tự kỷ luật để tạo ra các nguyên tắc tổ chức và các model lõi được gọt giũa sao cho không chứa gì không cải thiện đáng kể độ sáng rõ của thiết kế. Sự thật là, gần như mọi thứ đều cản trở thứ gì đó, nên từng phần tử đều phải xứng đáng với giá của nó. Nhận ra rằng ý tưởng hay nhất của bạn nhiều khả năng sẽ cản trở ai đó, đòi hỏi sự khiêm tốn.

</template>
</Parallel>

<Parallel>
<template #en>

**Objects are specialists; developers are generalists.**

</template>
<template #vi>

**Object là chuyên gia; developer là nhà đa năng.**

</template>
</Parallel>

<Parallel>
<template #en>

The essence of good object design is to give each object a clear and narrow responsibility and to reduce interdependence to an absolute minimum. Sometimes we try to make interactions on teams as tidy as they should be in our software. A good project has lots of people sticking their nose in other people's business. Developers play with frameworks. Architects write application code. Everyone talks to everyone. It is efficiently chaotic. Make the objects into specialists; let the developers be generalists.

</template>
<template #vi>

Tinh túy của thiết kế object tốt là trao cho từng object một trách nhiệm rõ và hẹp, và giảm sự phụ thuộc lẫn nhau xuống mức tối thiểu tuyệt đối. Đôi khi ta cố làm các tương tác giữa các nhóm con người gọn gàng như trong phần mềm của ta. Một dự án tốt có rất nhiều người thò mũi vào việc của người khác. Developer nghịch framework. Kiến trúc sư viết code ứng dụng. Ai cũng nói chuyện với ai. Nó hỗn loạn một cách hiệu quả. Hãy biến các object thành chuyên gia; hãy để các developer là nhà đa năng.

</template>
</Parallel>

<Parallel>
<template #en>

Because I've made the distinction between strategic design and other kinds of design to help clarify the tasks involved, I must point out that having two kinds of design activity does not mean having two kinds of people. Creating a supple design based on a deep model is an advanced design activity, but the details are so important that it has to be done by someone working with the code. Strategic design emerges out of application design, yet it requires a big-picture view of activity, possibly spanning multiple teams. People love to find ways to chop up tasks so that design experts don't have to know the business and domain experts don't have to understand technology. There is a limit to how much an individual can learn, but overspecialization takes the steam out of domain-driven design.

</template>
<template #vi>

Vì tôi đã phân biệt thiết kế chiến lược với các loại thiết kế khác để làm sáng rõ các nhiệm vụ, tôi phải chỉ ra rằng có hai loại hoạt động thiết kế không đồng nghĩa với có hai loại người. Tạo một thiết kế mềm dẻo dựa trên một model sâu là một hoạt động thiết kế cấp cao, nhưng chi tiết quan trọng đến mức phải do người trực tiếp làm code thực hiện. Thiết kế chiến lược nổi sinh từ thiết kế ứng dụng, nhưng lại đòi cái nhìn toàn cảnh của hoạt động, có khi trải qua nhiều nhóm. Mọi người thích tìm cách chặt nhỏ nhiệm vụ để chuyên gia thiết kế không cần biết nghiệp vụ và chuyên gia domain không cần hiểu công nghệ. Khả năng học của một cá nhân có giới hạn, nhưng quá chuyên môn hóa sẽ rút cạn hơi sức của domain-driven design.

</template>
</Parallel>

<BiHeading anchor="who-sets-the-strategy-s4" en="The Same Goes for the Technical Frameworks" vi="Cũng vậy với các framework kỹ thuật" />

<Parallel>
<template #en>

Technical frameworks can greatly accelerate application development, including the domain layer, by providing an infrastructure layer that frees the application from implementing basic services, and by helping to isolate the domain from other concerns. But there is a risk that an architecture can interfere with expressive implementations of the domain model and easy change. This can happen even when the framework designers had no intention of venturing into the domain or application layers.

</template>
<template #vi>

Các framework kỹ thuật có thể tăng tốc mạnh việc phát triển ứng dụng, kể cả tầng domain, bằng cách cung cấp một tầng hạ tầng giải phóng ứng dụng khỏi việc tự cài các dịch vụ cơ bản, và bằng cách giúp cô lập domain khỏi các mối quan tâm khác. Nhưng có rủi ro rằng một kiến trúc có thể cản trở các cài đặt giàu diễn đạt của domain model và sự thay đổi dễ dàng. Điều này có thể xảy ra ngay cả khi các nhà thiết kế framework chẳng có ý định đặt chân vào tầng domain hay tầng ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

The same biases that limit the downside of strategic design can help with technical architecture. Evolution, minimalism, and involvement with the application development team can lead to a continuously refined set of services and rules that genuinely help application development without getting in the way. Architectures that don't follow this path will either stifle the creativity of application development or will find their architecture circumvented, leaving application development, for practical purposes, with no architecture at all.

</template>
<template #vi>

Cùng những thiên lệch làm hạn chế mặt trái của thiết kế chiến lược có thể giúp cho kiến trúc kỹ thuật. Tiến hóa, tối giản, và tham gia cùng nhóm phát triển ứng dụng có thể dẫn tới một tập dịch vụ và quy tắc được tinh luyện liên tục, thực sự giúp được phát triển ứng dụng mà không cản đường. Các kiến trúc không đi theo con đường này sẽ hoặc làm ngộp sáng tạo của phát triển ứng dụng, hoặc thấy kiến trúc của mình bị né tránh, để rồi trên thực tế phát triển ứng dụng chẳng còn kiến trúc nào.

</template>
</Parallel>

<Parallel>
<template #en>

There is one particular attitude that will surely ruin a framework.

</template>
<template #vi>

Có một thái độ đặc biệt chắc chắn làm hỏng một framework.

</template>
</Parallel>

<Parallel>
<template #en>

**Don't write frameworks for dummies.**

</template>
<template #vi>

**Đừng viết framework kiểu viết cho "người kém".**

</template>
</Parallel>

<Parallel>
<template #en>

Team divisions that assume some developers are not smart enough to design are likely to fail because they underestimate the difficulty of application development. If those people are not smart enough to design, they shouldn't be assigned to develop software. If they are smart enough, then the attempts to coddle them will only put up barriers between them and the tools they need.

</template>
<template #vi>

Những cách chia nhóm mà ngầm cho rằng một số developer không đủ thông minh để thiết kế nhiều khả năng thất bại, vì chúng đánh giá thấp độ khó của phát triển ứng dụng. Nếu những người đó không đủ thông minh để thiết kế, họ không nên được phân công phát triển phần mềm. Nếu họ đủ thông minh, thì những cố gắng bao bọc họ chỉ dựng thêm rào cản giữa họ với các tool họ cần.

</template>
</Parallel>

<Parallel>
<template #en>

This attitude also poisons the relationship between teams. I've ended up on arrogant teams like this and found myself apologizing to developers in every conversation, embarrassed by my association. (I've never managed to change such a team, I'm afraid.)

</template>
<template #vi>

Thái độ này cũng đầu độc quan hệ giữa các nhóm. Tôi từng rơi vào những nhóm kiêu ngạo như thế và thấy mình phải xin lỗi developer trong mọi cuộc trò chuyện, ngượng vì sự liên đới. (Tôi e là chưa bao giờ thay đổi nổi một nhóm kiểu ấy.)

</template>
</Parallel>

<Parallel>
<template #en>

Now, encapsulating irrelevant technical detail is completely different from the kind of prepackaging I'm disparaging. A framework can place powerful abstractions and tools in developers' hands and free them from drudgery. It is hard to describe the difference in a generalized way, but you can tell the difference by asking the framework designers what they expect of the person who will be using the tool/framework/components. If the designers seem to have a high level of respect for the user of the framework, then they are probably on the right track.

</template>
<template #vi>

Còn việc đóng gói chi tiết kỹ thuật không liên quan thì hoàn toàn khác kiểu đóng gói sẵn mà tôi đang chê. Một framework có thể đặt vào tay developer các trừu tượng và tool mạnh, giải phóng họ khỏi những việc lặp lại chán chê. Khó diễn đạt khác biệt ấy một cách tổng quát, nhưng bạn nhận ra được bằng cách hỏi các nhà thiết kế framework xem họ kỳ vọng gì ở người sẽ dùng tool/framework/component đó. Nếu các nhà thiết kế dường như tôn trọng người dùng framework ở mức cao, thì nhiều khả năng họ đang đi đúng hướng.

</template>
</Parallel>

<BiHeading anchor="who-sets-the-strategy-s5" en="Beware the Master Plan" vi="Coi chừng bản quy hoạch tổng thể" />

<Parallel>
<template #en>

A group of architects (the kind who design physical buildings), led by Christopher Alexander, were advocates of piecemeal growth in the realm of architecture and city planning. They explained very nicely why master plans fail.

</template>
<template #vi>

Một nhóm kiến trúc sư (kiểu thiết kế nhà cửa vật lý) do Christopher Alexander dẫn đầu từng là những người đề xướng tăng trưởng từng mảnh trong lĩnh vực kiến trúc và quy hoạch đô thị. Họ giải thích rất hay vì sao các bản quy hoạch tổng thể thất bại.

</template>
</Parallel>

<Parallel>
<template #en>

Without a planning process of some kind, there is not a chance in the world that the University of Oregon will ever come to possess an order anywhere near as deep and harmonious as the order that underlies the University of Cambridge.

</template>
<template #vi>

Không có một quy trình hoạch định nào đó, thì chẳng có lấy một cơ hội trên đời mà Đại học Oregon sẽ từng có được một trật tự đâu gần sâu sắc và hài hòa như trật tự nền tảng của Đại học Cambridge.

</template>
</Parallel>

<Parallel>
<template #en>

The master plan has been the conventional way of approaching this difficulty. The master plan attempts to set down enough guidelines to provide for coherence in the environment as a whole-and still leave freedom for individual buildings and open spaces to adapt to local needs.

</template>
<template #vi>

Bản quy hoạch tổng thể từ lâu là cách tiếp cận thông thường cho khó khăn này. Bản quy hoạch tổng thể cố đặt ra đủ nhiều định hướng để bảo đảm sự mạch lạc của tổng thể môi trường — mà vẫn để lại tự do cho từng tòa nhà và khoảng trống thích ứng với nhu cầu địa phương.

</template>
</Parallel>

<Parallel>
<template #en>

. . . and all the various parts of this future university will form a coherent whole, because they were simply plugged into the slots of the design.

</template>
<template #vi>

. . . và mọi bộ phận đa dạng của đại học tương lai ấy sẽ tạo thành một tổng thể mạch lạc, vì chúng đơn giản được cắm vào các khe của bản thiết kế.

</template>
</Parallel>

<Parallel>
<template #en>

. . . in practice master plans fail-because they create totalitarian order, not organic order. They are too rigid; they cannot easily adapt to the natural and unpredictable changes that inevitably arise in the life of a community. As these changes occur . . . the master plan becomes obsolete, and is no longer followed. And even to the extent that master plans are followed . . . they do not specify enough about connections between buildings, human scale, balanced function, etc. to help each local act of building and design become well-related to the environment as a whole.

</template>
<template #vi>

. . . trên thực tế các bản quy hoạch tổng thể thất bại — vì chúng tạo trật tự toàn trị, chứ không phải trật tự hữu cơ. Chúng quá cứng; chúng không dễ thích ứng với những thay đổi tự nhiên và khó lường tất yếu nảy sinh trong đời một cộng đồng. Khi những thay đổi ấy xảy ra . . . bản quy hoạch tổng thể trở nên lỗi thời và không còn được tuân theo. Và ngay ở mức chúng được tuân theo . . . chúng không đặc tả đủ về các kết nối giữa các tòa nhà, tỷ lệ con người, chức năng cân bằng, v.v. để giúp từng hành động xây dựng và thiết kế cục bộ trở nên gắn kết tốt với môi trường tổng thể.

</template>
</Parallel>

<Parallel>
<template #en>

. . . The attempt to steer such a course is rather like filling in the colors in a child's coloring book . . . . At best, the order which results from such a process is banal.

</template>
<template #vi>

. . . Nỗ lực lái một hướng đi như thế khá giống tô màu vào sách tô màu của trẻ con . . . . Cùng lắm, trật tự sinh ra từ một quá trình như thế là nhạt nhẽo.

</template>
</Parallel>

<Parallel>
<template #en>

. . . Thus, as a source of organic order, a master plan is both too precise, and not precise enough. The totality is too precise: the details are not precise enough.

</template>
<template #vi>

. . . Như vậy, với tư cách nguồn trật tự hữu cơ, một bản quy hoạch tổng thể vừa quá chính xác, vừa không đủ chính xác. Tổng thể quá chính xác; chi tiết lại không đủ chính xác.

</template>
</Parallel>

<Parallel>
<template #en>

. . . the existence of a master plan alienates the users [because, by definition] the members of the community can have little impact on the future shape of their community because most of the important decisions have already been made.

</template>
<template #vi>

. . . sự tồn tại của một bản quy hoạch tổng thể làm người dùng xa lánh [vì, theo định nghĩa] các thành viên của cộng đồng ít có thể tác động tới hình dạng tương lai của cộng đồng mình, do phần lớn các quyết định quan trọng đã được đưa ra rồi.

</template>
</Parallel>

<Parallel>
<template #en>

-From The Oregon Experiment, pp. 16-28 (Alexander et al. 1975)

</template>
<template #vi>

- Trích từ *The Oregon Experiment*, tr. 16-28 (Alexander và cộng sự 1975)

</template>
</Parallel>

<Parallel>
<template #en>

Alexander and his colleagues advocated instead a set of principles for all community members to apply to every act of piecemeal growth, so that "organic order" emerges, well adapted to circumstances.

</template>
<template #vi>

Alexander và các đồng nghiệp đề xướng thay vào đó một tập nguyên tắc để mọi thành viên cộng đồng áp cho từng hành động tăng trưởng từng mảnh, để "trật tự hữu cơ" nổi sinh, khớp với hoàn cảnh.

</template>
</Parallel>



