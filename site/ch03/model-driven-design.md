---
title: "MODEL-DRIVEN DESIGN"
description: "Thiết kế hướng mô hình (model-driven design)"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3: Gắn kết mô hình với phần cài đặt</span><span class=\"nav-en\">Chapter 3: Binding Model and Implementation</span></span>"
  link: "/ch03/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Paradigm mô hình hóa và hỗ trợ công cụ</span><span class=\"nav-en\">Modeling Paradigms and Tool Support</span></span>"
  link: "/ch03/modeling-paradigms-and-tool-support"
---

<BiHeading anchor="model-driven-design" en="MODEL-DRIVEN DESIGN" vi="Thiết kế hướng mô hình (model-driven design)" />

<Parallel>
<template #en>

The astrolabe, used to compute star positions, is a mechanical implementation of a model of the sky.

</template>
<template #vi>

Thiên văn bàn (astrolabe) — dùng để tính vị trí các vì sao — là một cài đặt cơ học của model về bầu trời.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch03/misc-006.png" alt="illustration" />

<Parallel>
<template #en>

Tightly relating the code to an underlying model gives the code meaning and makes the model relevant.

</template>
<template #vi>

Gắn kết chặt chẽ code với một model nền tảng giúp code có ý nghĩa và giữ cho model luôn còn giá trị.

</template>
</Parallel>

<Parallel>
<template #en>

❊ ❊ ❊

</template>
<template #vi>

❊ ❊ ❊

</template>
</Parallel>

<Parallel>
<template #en>

Projects that have no domain model at all, but just write code to fulfill one function after another, gain few of the advantages of knowledge crunching and communication discussed in the previous two chapters. A complex domain will swamp them.

</template>
<template #vi>

Những dự án hoàn toàn không có domain model mà chỉ viết code để thực hiện hết chức năng này đến chức năng khác sẽ hưởng được rất ít lợi ích của việc chắt lọc tri thức (knowledge crunching) và giao tiếp như đã bàn trong hai chương trước. Một domain phức tạp sẽ nhấn chìm họ.

</template>
</Parallel>

<Parallel>
<template #en>

On the other hand, many complex projects do attempt some sort of domain model, but they don't maintain a tight connection between the model and the code. The model they develop, possibly useful as an exploratory tool at the outset, becomes increasingly irrelevant and even misleading. All the care lavished on the model provides little reassurance that the design is correct, because the two are different.

</template>
<template #vi>

Mặt khác, nhiều dự án phức tạp có cố gắng xây dựng một dạng domain model nào đó, nhưng lại không duy trì kết nối chặt chẽ giữa model và code. Model họ phát triển, dù có thể hữu ích như một công cụ khám phá ban đầu, dần trở nên không còn liên quan và thậm chí gây hiểu lầm. Mọi công sức đổ vào model không mang lại bảo đảm nào rằng thiết kế là đúng, vì hai thứ đó khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

This connection can break down in many ways, but the detachment is often a conscious choice. Many design methodologies advocate an analysis model, quite distinct from the design and usually developed by different people. It is called an analysis model because it is the product of analyzing the business domain to organize its concepts without any consideration of the part it will play in a software system. An analysis model is meant as a tool for understanding only;

</template>
<template #vi>

Sự kết nối này có thể đứt gãy theo nhiều cách, nhưng sự tách rời thường là một lựa chọn có chủ ý. Nhiều phương pháp thiết kế chủ trương dùng một *analysis model* hoàn toàn tách biệt với thiết kế và thường do những người khác nhau xây dựng. Nó được gọi là analysis model vì đây là sản phẩm của việc phân tích domain nghiệp vụ nhằm tổ chức các khái niệm của nó mà không xét đến vai trò nó sẽ đóng trong một hệ thống phần mềm. Analysis model chỉ được dùng như công cụ để hiểu;

</template>
</Parallel>

<BiHeading anchor="model-driven-design-s1" en="A Medieval Sky Computer" vi="Máy tính bầu trời thời Trung cổ" />

<Parallel>
<template #en>

Ancient Greek astronomers devised the astrolabe, which was perfected by medieval Islamic scientists. A rotating web (called a rete) represented the positions of the fixed stars on the celestial sphere. Interchangeable plates engraved with a local spherical coordinate system represented the views from different latitudes. Rotating the rete against the plate enabled a calculation of celestial positions for any time and day of the year. Conversely, given a stellar or solar position, the time could be calculated. The astrolabe was a mechanical implementation of an object-oriented model of the sky.

</template>
<template #vi>

Các nhà thiên văn Hy Lạp cổ đại đã nghĩ ra thiên văn bàn, sau đó được các nhà khoa học Hồi giáo thời Trung cổ hoàn thiện. Một mạng lưới xoay (gọi là *rete*) biểu diễn vị trí các ngôi sao cố định trên thiên cầu. Các tấm đĩa thay thế được khắc hệ tọa độ cầu địa phương tương ứng với các vĩ độ khác nhau. Xoay rete so với đĩa cho phép tính vị trí thiên thể vào bất kỳ giờ nào trong năm. Ngược lại, biết vị trí sao hoặc mặt trời, có thể suy ra thời gian. Thiên văn bàn là một cài đặt cơ học của model hướng đối tượng về bầu trời.

</template>
</Parallel>

<Parallel>
<template #en>

mixing in implementation concerns is thought to muddy the waters. Later, a design is created that may have only a loose correspondence to the analysis model. The analysis model is not created with design issues in mind, and therefore it is likely to be quite impractical for those needs.

</template>
<template #vi>

việc đưa các mối quan tâm về cài đặt vào được cho là sẽ làm vẩn đục vấn đề. Sau đó, một thiết kế được tạo ra nhưng có thể chỉ tương ứng lỏng lẻo với analysis model. Vì analysis model không được xây dựng với những vấn đề thiết kế trong đầu, nó rất có thể khá không thực tế cho những nhu cầu đó.

</template>
</Parallel>

<Parallel>
<template #en>

Some knowledge crunching happens during such an analysis, but most of it is lost when coding begins, when the developers are forced to come up with new abstractions for the design. Then there is no guarantee that the insights gained by the analysts and embedded in the model will be retained or rediscovered. At this point, maintaining any mapping between the design and the loosely connected model is not cost-effective.

</template>
<template #vi>

Một phần việc chắt lọc tri thức diễn ra trong quá trình phân tích như vậy, nhưng phần lớn bị mất đi khi bắt đầu viết code, khi các lập trình viên buộc phải tự đặt ra các trừu tượng mới cho thiết kế. Lúc này không có gì đảm bảo rằng những hiểu biết mà các nhà phân tích đã thu được và nhúng vào model sẽ được giữ lại hay tái khám phá. Duy trì bất kỳ ánh xạ nào giữa thiết kế và model lỏng lẻo đó không còn hiệu quả về chi phí nữa.

</template>
</Parallel>

<Parallel>
<template #en>

The pure analysis model even falls short of its primary goal of understanding the domain, because crucial discoveries always emerge during the design/implementation effort. Very specific, unanticipated problems always arise. An up-front model will go into depth about some irrelevant subjects, while it overlooks some important subjects. Other subjects will be represented in ways that are not useful to the application. The result is that pure analysis models get abandoned soon after coding starts, and most of the ground has to be covered again. But the second time around, if the developers perceive analysis to be a separate process, modeling happens in a less disciplined way. If the managers perceive analysis to be a separate process, the development team may not be given adequate access to domain experts.

</template>
<template #vi>

Analysis model thuần túy thậm chí không đạt được mục tiêu chính là hiểu domain, vì những phát hiện quan trọng luôn xuất hiện trong quá trình thiết kế và cài đặt. Những vấn đề rất cụ thể và không lường trước luôn nảy sinh. Một model xây dựng trước sẽ đi sâu vào những chủ đề không liên quan trong khi bỏ qua những chủ đề quan trọng. Những chủ đề khác sẽ được biểu diễn theo cách không hữu ích cho ứng dụng. Kết quả là các analysis model thuần túy bị bỏ rơi ngay sau khi bắt đầu viết code, và phần lớn công việc phải làm lại từ đầu. Nhưng lần thứ hai, nếu lập trình viên xem phân tích là một quy trình tách biệt, việc mô hình hóa diễn ra kém kỷ luật hơn. Nếu quản lý xem phân tích là một quy trình tách biệt, nhóm phát triển có thể không được tiếp cận đầy đủ với các chuyên gia domain.

</template>
</Parallel>

<Parallel>
<template #en>

Whatever the cause, software that lacks a concept at the foundation of its design is, at best, a mechanism that does useful things without explaining its actions.

</template>
<template #vi>

Dù nguyên nhân là gì, phần mềm thiếu khái niệm làm nền tảng cho thiết kế của nó, tốt nhất cũng chỉ là một cơ chế làm được những thứ hữu ích mà không giải thích được hành động của chính nó.

</template>
</Parallel>

<Parallel>
<template #en>

If the design, or some central part of it, does not map to the domain model, that model is of little value, and the correctness of the software is suspect. At the same time, complex mappings between models and design functions are difficult to understand and, in practice, impossible to maintain as the design changes. A deadly divide opens between analysis and design so that insight gained in each of those activities does not feed into the other.

</template>
<template #vi>

Nếu thiết kế — hoặc một phần trung tâm của nó — không ánh xạ được vào domain model, model đó có rất ít giá trị và tính đúng đắn của phần mềm trở nên đáng ngờ. Đồng thời, những ánh xạ phức tạp giữa model và các hàm thiết kế rất khó hiểu và, trong thực tế, không thể duy trì khi thiết kế thay đổi. Một hố sâu chết người mở ra giữa phân tích và thiết kế khiến cho hiểu biết thu được từ mỗi hoạt động không nuôi dưỡng được hoạt động kia.

</template>
</Parallel>

<Parallel>
<template #en>

An analysis must capture fundamental concepts from the domain in a comprehensible, expressive way. The design has to specify a set of components that can be constructed with the programming tools in use on the project that will perform efficiently in the target deployment environment and will correctly solve the problems posed for the application.

</template>
<template #vi>

Phân tích phải nắm bắt các khái niệm cơ bản của domain theo cách dễ hiểu và biểu đạt được. Thiết kế phải xác định một tập hợp các thành phần có thể xây dựng bằng các công cụ lập trình đang dùng trong dự án, hoạt động hiệu quả trong môi trường triển khai đích và giải quyết đúng các bài toán đặt ra cho ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

MODEL-DRIVEN DESIGN discards the dichotomy of analysis model and design to search out a single model that serves both purposes. Setting aside purely technical issues, each object in the design plays a conceptual role described in the model. This requires us to be more demanding of the chosen model, since it must fulfill two quite different objectives.

</template>
<template #vi>

Thiết kế hướng mô hình (model-driven design) loại bỏ sự phân tách giữa analysis model và thiết kế để tìm kiếm một model duy nhất phục vụ cả hai mục đích. Bỏ qua các vấn đề thuần kỹ thuật, mỗi đối tượng trong thiết kế đóng một vai trò khái niệm được mô tả trong model. Điều này đòi hỏi chúng ta khắt khe hơn với model đã chọn, vì nó phải đáp ứng hai mục tiêu khá khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

There are always many ways of abstracting a domain, and there are always many designs that can solve an application problem. This is what makes it practical to bind the model and design. This binding mustn't come at the cost of a weakened analysis, fatally compromised by technical considerations. Nor can we accept clumsy designs, reflecting domain ideas but eschewing software design principles. This approach demands a model that works well as both analysis and design. When a model doesn't seem to be practical for implementation, we must search for a new one. When a model doesn't faithfully express the key concepts of the domain, we must search for a new one. The modeling and design process then becomes a single iterative loop.

</template>
<template #vi>

Luôn có nhiều cách trừu tượng hóa một domain, và luôn có nhiều thiết kế có thể giải quyết bài toán ứng dụng. Chính điều này làm cho việc gắn kết model với thiết kế trở nên khả thi. Sự gắn kết đó không được đánh đổi bằng một phân tích bị suy yếu, bị tổn hại nghiêm trọng bởi các cân nhắc kỹ thuật. Chúng ta cũng không thể chấp nhận những thiết kế vụng về, phản ánh ý tưởng domain nhưng lại né tránh các nguyên tắc thiết kế phần mềm. Cách tiếp cận này đòi hỏi một model vừa tốt cho phân tích vừa tốt cho thiết kế. Khi một model tỏ ra không thực tế để cài đặt, ta phải tìm model mới. Khi một model không diễn đạt trung thực các khái niệm chính của domain, ta cũng phải tìm model mới. Lúc đó quy trình mô hình hóa và thiết kế trở thành một vòng lặp lặp đi lặp lại duy nhất.

</template>
</Parallel>

<Parallel>
<template #en>

The imperative to relate the domain model closely to the design adds one more criterion for choosing the more useful models out of the universe of possible models. It calls for hard thinking and usually takes multiple iterations and a lot of refactoring, but it makes the model relevant.

</template>
<template #vi>

Yêu cầu gắn kết chặt chẽ domain model với thiết kế thêm vào một tiêu chí nữa để lựa chọn những model hữu ích hơn trong vũ trụ các model có thể có. Điều đó đòi hỏi tư duy nghiêm túc và thường cần nhiều vòng lặp cùng nhiều lần tái cấu trúc (refactoring), nhưng nó giúp model luôn còn ý nghĩa.

</template>
</Parallel>

<Parallel>
<template #en>

Therefore:

</template>
<template #vi>

Vì vậy:

</template>
</Parallel>

<Parallel>
<template #en>

Design a portion of the software system to reflect the domain model in a very literal way, so that mapping is obvious. Revisit the model and modify it to be implemented more naturally in software, even as you seek to make it reflect deeper insight into the domain. Demand a single model that serves both purposes well, in addition to supporting a robust UBIQUITOUS LANGUAGE.

</template>
<template #vi>

Thiết kế một phần hệ thống phần mềm để phản ánh domain model một cách rất trực tiếp, sao cho ánh xạ trở nên hiển nhiên. Xem lại model và chỉnh sửa để nó được cài đặt tự nhiên hơn trong phần mềm, đồng thời tìm cách làm cho nó phản ánh sự hiểu biết sâu sắc hơn về domain. Yêu cầu một model duy nhất phục vụ tốt cả hai mục đích, ngoài việc hỗ trợ một ngôn ngữ phổ quát (UBIQUITOUS LANGUAGE) vững chắc.

</template>
</Parallel>

<Parallel>
<template #en>

Draw from the model the terminology used in the design and the basic assignment of responsibilities. The code becomes an expression of the model, so a change to the code may be a change to the model. Its effect must ripple through the rest of the project's activities accordingly.

</template>
<template #vi>

Rút ra từ model thuật ngữ dùng trong thiết kế và sự phân công trách nhiệm cơ bản. Code trở thành biểu đạt của model, do đó một thay đổi trong code có thể là một thay đổi trong model. Tác động của nó phải lan truyền tương ứng qua các hoạt động còn lại của dự án.

</template>
</Parallel>

<Parallel>
<template #en>

Figure 3.1

</template>
<template #vi>

Hình 3.1

</template>
</Parallel>

<Parallel>
<template #en>

To tie the implementation slavishly to a model usually requires software development tools and languages that support a modeling paradigm, such as object-oriented programming.

</template>
<template #vi>

Để gắn kết cài đặt chặt chẽ với một model thường đòi hỏi các công cụ và ngôn ngữ phát triển phần mềm hỗ trợ một paradigm mô hình hóa, chẳng hạn như lập trình hướng đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes there will be different models for different subsystems (see Chapter 14), but only one model should apply to a particular part of the system, throughout all aspects of the development effort, from the code to requirements analysis.

</template>
<template #vi>

Đôi khi sẽ có các model khác nhau cho các hệ thống con khác nhau (xem Chương 14), nhưng chỉ một model duy nhất nên áp dụng cho một phần cụ thể của hệ thống, xuyên suốt mọi khía cạnh của nỗ lực phát triển, từ code đến phân tích yêu cầu.

</template>
</Parallel>

<Parallel>
<template #en>

The single model reduces the chances of error, because the design is now a direct outgrowth of the carefully considered model. The design, and even the code itself, has the communicativeness of a model.

</template>
<template #vi>

Model duy nhất giúp giảm khả năng xảy ra lỗi, vì thiết kế giờ đây là kết quả trực tiếp của model đã được cân nhắc kỹ lưỡng. Thiết kế — và thậm chí chính bản thân code — mang tính truyền đạt của một model.

</template>
</Parallel>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded -->

</template>
<template #vi>

&lt;!-- formula-not-decoded -->

</template>
</Parallel>

<Parallel>
<template #en>

Developing a single model that captures the problem and provides a practical design is easier said than done. You can't just take any model and turn it into a workable design. The model has to be carefully crafted to make for a practical implementation. Design and implementation techniques have to be employed that allow code to express a model effectively (see Part II). Knowledge crunchers explore model options and refine them into practical software elements. Development becomes an iterative process of refining the model, the design, and the code as a single activity (see Part III).

</template>
<template #vi>

Phát triển một model duy nhất nắm bắt được bài toán và cung cấp một thiết kế thực tế dễ nói hơn làm. Bạn không thể lấy bất kỳ model nào và biến nó thành một thiết kế khả thi. Model phải được chắt lọc cẩn thận để tạo ra một cài đặt thực tế. Các kỹ thuật thiết kế và cài đặt phải được vận dụng để code diễn đạt model một cách hiệu quả (xem Phần II). Những người chắt lọc tri thức khám phá các phương án model và tinh chỉnh chúng thành các phần tử phần mềm thực tế. Phát triển trở thành một quy trình lặp để tinh chỉnh model, thiết kế và code như một hoạt động thống nhất (xem Phần III).

</template>
</Parallel>
