---
title: "One Team, One Language"
description: "Một đội ngũ, một ngôn ngữ"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình hóa thành lời</span><span class=\"nav-en\">Modeling Out Loud</span></span>"
  link: "/ch02/modeling-out-loud"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tài liệu và sơ đồ</span><span class=\"nav-en\">Documents and Diagrams</span></span>"
  link: "/ch02/documents-and-diagrams"
---

<BiHeading anchor="one-team-one-language" en="One Team, One Language" vi="Một đội ngũ, một ngôn ngữ" />

<Parallel>
<template #en>

Technical people often feel the need to "shield" the business experts from the domain model. They say:

</template>
<template #vi>

Người kỹ thuật thường thấy cần "che" chuyên gia nghiệp vụ khỏi domain model. Họ bảo:

</template>
</Parallel>

<Parallel>
<template #en>

"Too abstract for them."

</template>
<template #vi>

"Trừu tượng quá, các anh ấy không thể hiểu nổi."

</template>
</Parallel>

<Parallel>
<template #en>

"They don't understand objects."

</template>
<template #vi>

"Họ đâu có hiểu đối tượng."

</template>
</Parallel>

<Parallel>
<template #en>

"We have to collect requirements in their terminology."

</template>
<template #vi>

"Ta phải thu thập yêu cầu bằng thuật ngữ của họ chứ."

</template>
</Parallel>

<Parallel>
<template #en>

These are just a few of the reasons I've heard for having two languages on the team. Forget them.

</template>
<template #vi>

Đấy mới là vài lý do trong số những lý do tôi từng nghe để để một đội mang hai ngôn ngữ. Hãy quên chúng đi.

</template>
</Parallel>

<Parallel>
<template #en>

Of course there are technical components of the design that may not concern the domain experts, but the core of the model had better interest them. Too abstract? Then how do you know the abstractions are sound? Do you understand the domain as deeply as they do? Sometimes specific requirements are collected from lower-level users, and a subset of the more concrete terminology may be needed for them, but a domain expert is assumed to be capable of thinking somewhat deeply about his or her field. If sophisticated domain experts don't understand the model, there is something wrong with the model.

</template>
<template #vi>

Tất nhiên vẫn có những bộ phận kỹ thuật của thiết kế mà chuyên gia domain chẳng cần quan tâm, nhưng lõi của model thì tốt nhất là phải làm họ thấy thú vị. Trừu tượng quá ư? Vậy bạn lấy gì biết các phép trừu tượng ấy đứng vững? Bạn có hiểu domain sâu bằng họ không? Đôi khi yêu cầu cụ thể được thu từ những người dùng cấp thấp hơn, và một phần của bộ thuật ngữ cụ thể hơn có thể cần cho họ, nhưng một chuyên gia domain vẫn được mặc định là có khả năng tư duy khá sâu về lĩnh vực của mình. Nếu những chuyên gia domain sành sõi mà không hiểu model thì lỗi nằm ở model.

</template>
</Parallel>

<Parallel>
<template #en>

Now at the beginning, when the users are discussing future capabilities of the system that haven't been modeled yet, there is no model for them to use. But as soon as they begin to work through these new ideas with the developers, the process of groping toward a shared model begins. It may start out awkward and incomplete, but it will gradually get refined. As the new language evolves, the domain experts must make the extra effort to adopt it, and to retrofit any old documents that are still important.

</template>
<template #vi>

Còn lúc khởi đầu, khi người dùng bàn về những năng lực tương lai của hệ thống chưa được mô hình hóa, thì chưa có model nào để họ dùng. Nhưng ngay khi họ bắt tay cùng lập trình viên xuyên qua những ý tưởng mới ấy, tiến trình mò tới một model dùng chung cũng khởi sự. Nó có thể chập chững và thiếu sót lúc đầu, nhưng sẽ dần được tinh chỉnh. Khi thứ ngôn ngữ mới tiến hóa, chuyên gia domain phải bỏ công thêm để tiếp nhận nó, và để làm lại những tài liệu cũ nào vẫn còn quan trọng.

</template>
</Parallel>

<Parallel>
<template #en>

When domain experts use this LANGUAGE in discussions with developers or among themselves, they quickly discover areas where the model is inadequate for their needs or seems wrong to them. The domain experts (with the help of the developers) will also find areas where the precision of the model-based language exposes contradictions or vagueness in their thinking.

</template>
<template #vi>

Khi chuyên gia domain dùng chính ngôn ngữ này trong các buổi bàn với lập trình viên hoặc giữa họ với nhau, họ nhanh chóng phát hiện những vùng model chưa đủ cho nhu cầu của họ hoặc có vẻ sai với họ. Chuyên gia domain (có lập trình viên trợ lực) cũng sẽ tìm ra những chỗ mà độ chính xác của ngôn ngữ dựa trên model phơi bày mâu thuẫn hay mơ hồ trong tư duy của chính họ.

</template>
</Parallel>

<Parallel>
<template #en>

The developers and domain experts can informally test the model by walking through scenarios, using the model objects stepby-step. Almost every discussion is an opportunity for the developers and user experts to play with the model together, deepening each other's understanding and refining concepts as they go.

</template>
<template #vi>

Lập trình viên và chuyên gia domain có thể thử model một cách không chính thức bằng cách cùng đi qua từng kịch bản, dùng từng bước các đối tượng của model. Gần như mọi cuộc thảo luận đều là một cơ hội cho lập trình viên và chuyên gia dùng chung nhau chơi cùng model, làm sâu thêm hiểu biết lẫn nhau và tinh chỉnh khái niệm trên đường đi.

</template>
</Parallel>

<Parallel>
<template #en>

The domain experts can use the language of the model in writing use cases, and can work even more directly with the model by specifying acceptance tests.

</template>
<template #vi>

Chuyên gia domain có thể dùng ngôn ngữ của model để viết use case, và có thể làm việc trực tiếp hơn nữa với model bằng cách đặc tả các kiểm thử nghiệm thu (acceptance test).

</template>
</Parallel>

<Parallel>
<template #en>

Objections are sometimes raised to the idea of using the language of the model to collect requirements. After all, shouldn't requirements be independent of the design that fulfills them? This overlooks the reality that all language is based on some model. The meanings of words are slippery things. The domain model will typically derive from the domain experts' own jargon but will have been "cleaned up," to have sharper, narrower definitions. Of course, the domain experts should object if these definitions diverge from the meanings accepted in the field. In an Agile process, requirements evolve as a project goes along because hardly ever does the knowledge exist up front to specify an application adequately. Part of this evolution should be the reframing of the requirements in the refined UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Thi thoảng có lời phản đối ý tưởng dùng ngôn ngữ của model để thu thập yêu cầu. Rốt cuộc, yêu cầu chẳng nên độc lập với thiết kế đáp ứng nó sao? Lối nghĩ đó bỏ sót thực tế là mọi ngôn ngữ đều dựa trên một model nào đó. Nghĩa của từ vốn là thứ trơn trượt. Domain model thường sẽ bắt nguồn từ chính biệt ngữ của chuyên gia domain nhưng đã được "giặt sạch", mang những định nghĩa sắc và hẹp hơn. Dĩ nhiên, nếu những định nghĩa ấy lệch khỏi nghĩa được thừa nhận trong ngành, chuyên gia domain nên phản đối. Trong quy trình Agile, yêu cầu tiến hóa theo dự án trôi đi, vì hiếm khi tri thức đủ sẵn từ đầu để đặc tả một application thỏa đáng. Một phần của sự tiến hóa ấy nên là việc đóng lại khung yêu cầu bằng ngôn ngữ phổ quát đã tinh chỉnh.

</template>
</Parallel>

<Parallel>
<template #en>

Multiplicity of languages is often necessary, but the linguistic division should never be between the domain experts and the developers. (Chapter 12, "Maintaining Model Integrity," deals with the coexistence of models on the same project.)

</template>
<template #vi>

Sự đa dạng của các ngôn ngữ thường là cần thiết, nhưng ranh giới ngôn ngữ tuyệt đối không được nằm giữa chuyên gia domain và lập trình viên. (Sách gốc dẫn Chương 12 cho nội dung này; trong cuốn của bạn, "Maintaining Model Integrity" là Chương 14 — nơi bàn về sự cộng tồn của nhiều model trên cùng dự án.)

</template>
</Parallel>

<Parallel>
<template #en>

Of course, developers do use technical terminology that a domain expert wouldn't understand. Developers have an extensive jargon that they need to discuss the technical aspects of a system. Almost certainly, the users will also have specialized jargon that goes well beyond the narrow scope of the application and the understanding of the developers. But these are extensions to the language. These dialects should not contain alternative vocabularies for the same domain that reflect distinct models.

</template>
<template #vi>

Tất nhiên, lập trình viên vẫn dùng thuật ngữ kỹ thuật mà chuyên gia domain không hiểu. Lập trình viên có một biệt ngữ rộng để bàn các khía cạnh kỹ thuật của hệ thống. Cũng gần như chắc chắn, người dùng sẽ có biệt ngữ chuyên môn vượt xa phạm vi hẹp của application lẫn tầm hiểu của lập trình viên. Nhưng đó là những phần mở rộng của ngôn ngữ. Các phương ngữ ấy không được chứa những bộ từ vựng thay thế cho cùng một domain mà phản chiếu những model khác nhau.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch02/misc-005.png" alt="illustration" />

<Parallel>
<template #en>

With a UBIQUITOUS LANGUAGE, conversations among developers, discussions among domain experts, and expressions in the code itself are all based on the same language, derived from a shared domain model.

</template>
<template #vi>

Với một ngôn ngữ phổ quát, chuyện trò giữa các lập trình viên, thảo luận giữa các chuyên gia domain, và cách diễn đạt trong chính code — tất cả đều dựa trên cùng một ngôn ngữ, xuất phát từ một domain model dùng chung.

</template>
</Parallel>
