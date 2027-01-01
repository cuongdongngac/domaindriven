---
title: "Chapter 11: Applying Analysis Patterns"
description: "Chương 11: Áp dụng Analysis Pattern"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tích hợp các pattern: bài toán chia cổ phần</span><span class=\"nav-en\">Integrating the Patterns: Shares Math</span></span>"
  link: "/ch10/integrating-the-patterns-shares-math"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình kế toán trong Analysis Patterns</span><span class=\"nav-en\">Accounting Models in Analysis Patterns</span></span>"
  link: "/ch11/accounting-models-in-analysis-patterns"
---

<BiHeading :level="1" anchor="ch11-title" en="Chapter 11: Applying Analysis Patterns" vi="Chương 11: Áp dụng Analysis Pattern" />

<Parallel>
<template #en>

Deep models and supple designs don't come easily. Progress comes from lots of learning about the domain, lots of talking, and lots of trial and error. Sometimes, though, we can get a leg up.

</template>
<template #vi>

Mô hình sâu và thiết kế uyển chuyển không đến dễ dàng. Sự tiến bộ đến từ quá trình học hỏi không ngừng về lĩnh vực nghiệp vụ, từ những cuộc đối thoại liên tục, và từ vô số lần thử sai. Tuy nhiên, đôi khi chúng ta có thể tìm được một chỗ dựa để bắt đầu.

</template>
</Parallel>

<Parallel>
<template #en>

When an experienced developer looking at a domain problem sees a familiar sort of responsibility or a familiar web of relationships, he or she can draw on the memory of how the problem was solved before. What models were tried and which worked? What difficulties arose in implementation and how were they resolved? The trial and error of that earlier experience is suddenly relevant to the new situation. Some of these patterns have been documented and shared, allowing the rest of us to draw on the accumulated experience.

</template>
<template #vi>

Khi một lập trình viên giàu kinh nghiệm nhìn vào một bài toán nghiệp vụ và nhận ra một loại trách nhiệm quen thuộc hay một mạng lưới quan hệ quen thuộc, họ có thể gọi lại ký ức về cách bài toán đó đã được giải quyết trước đây. Những mô hình nào đã được thử và mô hình nào đã hoạt động tốt? Những khó khăn nào nảy sinh trong quá trình triển khai và chúng đã được giải quyết ra sao? Những lần thử sai của kinh nghiệm trước đó bỗng nhiên trở nên thích hợp cho tình huống mới. Một số pattern đã được ghi chép lại và chia sẻ, cho phép những người còn lại chúng ta khai thác kinh nghiệm tích lũy đó.

</template>
</Parallel>

<Parallel>
<template #en>

In contrast to the fundamental building block patterns presented in Part II, and the supple design principles of Chapter 10, these patterns are higher level and more specialized, involving the use of a few objects to represent some concept. They let us cut through expensive trial and error to start with a model that is already expressive and implementable and addresses subtleties that might be costly to learn. From that starting point, we refactor and experiment. These are not out-of-the-box solutions.

</template>
<template #vi>

Khác với các pattern nền tảng được trình bày trong Phần II, và các nguyên tắc thiết kế uyển chuyển của Chương 10, những pattern này ở tầng cao hơn và chuyên biệt hơn — chúng liên quan đến việc dùng một vài đối tượng để biểu diễn một khái niệm nào đó. Chúng giúp ta bỏ qua những vòng thử sai tốn kém, để bắt đầu với một mô hình đã có tính diễn đạt, có thể triển khai được, và xử lý được những điểm tinh tế mà nếu tự mày mò sẽ rất tốn công. Từ điểm xuất phát đó, ta tái cấu trúc và thử nghiệm. Đây không phải là những giải pháp dùng ngay được.

</template>
</Parallel>

<Parallel>
<template #en>

In Analysis Patterns: Reusable Object Models, Martin Fowler defined his patterns this way:

</template>
<template #vi>

Trong cuốn *Analysis Patterns: Reusable Object Models*, Martin Fowler định nghĩa các pattern của mình như sau:

</template>
</Parallel>

<Parallel>
<template #en>

Analysis patterns are groups of concepts that represent a common construction in business modeling. It may be relevant to only one domain or it may span many domains. [Fowler 1997, p. 8]

</template>
<template #vi>

Analysis Pattern là các nhóm khái niệm biểu diễn một cấu trúc phổ biến trong mô hình hóa nghiệp vụ. Chúng có thể chỉ liên quan đến một lĩnh vực duy nhất, hoặc có thể trải rộng qua nhiều lĩnh vực khác nhau. [Fowler 1997, tr. 8]

</template>
</Parallel>

<Parallel>
<template #en>

The analysis patterns Fowler presents arose from experience in the field, and so they are practical, in the right situation. Such patterns provide someone facing a challenging domain with very valuable starting points for their iterative development process. The name emphasizes their conceptual nature. Analysis patterns are not technological solutions; they are guides to help you work out a model in a particular domain.

</template>
<template #vi>

Các Analysis Pattern mà Fowler trình bày đều bắt nguồn từ kinh nghiệm thực chiến, vì vậy chúng rất thiết thực trong đúng hoàn cảnh. Những pattern như vậy cung cấp cho người đang đối mặt với một lĩnh vực khó những điểm xuất phát vô cùng giá trị cho quá trình phát triển lặp lại của họ. Tên gọi này nhấn mạnh bản chất khái niệm của chúng. Analysis Pattern không phải là giải pháp công nghệ; chúng là những hướng dẫn giúp bạn xây dựng mô hình trong một lĩnh vực cụ thể.

</template>
</Parallel>

<Parallel>
<template #en>

What the name unfortunately does not convey is that there is significant discussion of implementation in these patterns, including some code. Fowler understands the pitfalls of analysis without thought for practical design. Here is an interesting example where he is looking even beyond deployment, to the implications of specific model choices on the long-term maintenance of the system in the field:

</template>
<template #vi>

Điều đáng tiếc là cái tên không truyền đạt được rằng trong các pattern này có rất nhiều thảo luận về triển khai thực tế, kể cả một số đoạn code. Fowler hiểu rõ những cạm bẫy của việc phân tích mà không nghĩ đến thiết kế thực tiễn. Sau đây là một ví dụ thú vị khi ông nhìn xa hơn cả giai đoạn triển khai, đến những hệ quả của các lựa chọn mô hình cụ thể đối với việc bảo trì hệ thống lâu dài trong thực tế:

</template>
</Parallel>

<Parallel>
<template #en>

When we build a new [accounting] practice, we create a network of new instances of the posting rule. We can do this without any recompilation or rebuilding of the system, while it is still up and running. There will be unavoidable occasions when we need a new subtype of posting rule, but these will be rare. [p. 151]

</template>
<template #vi>

Khi chúng ta xây dựng một nghiệp vụ [kế toán] mới, chúng ta tạo ra một mạng lưới các instance mới của posting rule. Chúng ta có thể làm điều này mà không cần biên dịch lại hay xây dựng lại hệ thống, trong khi nó vẫn đang chạy. Sẽ có những lúc không thể tránh khỏi khi chúng ta cần một kiểu con mới của posting rule, nhưng những trường hợp đó sẽ hiếm. [tr. 151]

</template>
</Parallel>

<Parallel>
<template #en>

On a mature project, model choices are often informed by experience with the application. Multiple implementations of various components will have been tried. Some of these will have been carried into production and even will have faced the maintenance phase. Many problems can be avoided when such experience is available. Analysis patterns at their best can carry that kind of experience from other projects, combining model insights with extensive discussions of design directions and implementation consequences. To discuss model ideas out of that context makes them harder to apply and risks opening the deadly divide between analysis and design, which is antithetical to MODEL-DRIVEN DESIGN.

</template>
<template #vi>

Ở một dự án trưởng thành, các lựa chọn mô hình thường được đúc kết từ kinh nghiệm thực tế với ứng dụng. Nhiều cách triển khai khác nhau cho các thành phần khác nhau đã được thử qua. Một số đã được đưa vào môi trường sản xuất và thậm chí đã trải qua giai đoạn bảo trì. Nhiều vấn đề có thể tránh được khi có sẵn kinh nghiệm như vậy. Analysis Pattern ở mức tốt nhất có thể mang kinh nghiệm từ các dự án khác, kết hợp những hiểu biết về mô hình với các thảo luận sâu rộng về hướng thiết kế và hệ quả triển khai. Thảo luận về ý tưởng mô hình tách rời khỏi ngữ cảnh đó khiến chúng khó áp dụng hơn và có nguy cơ tạo ra hố sâu chết người giữa phân tích và thiết kế — điều đó đi ngược lại MODEL-DRIVEN DESIGN.

</template>
</Parallel>

<Parallel>
<template #en>

The principle and application of analysis patterns can be explained better by example than through abstract description. In this chapter, I will give two examples of developers making use of a small, representative sample of models from the chapter "Inventory and Accounting" in Fowler 1997. The analysis patterns will be summarized just enough to support the examples. This is obviously not an attempt to catalog patterns of this kind or even to fully explain the sample patterns. The point is to illustrate their integration into the domain-driven design process.

</template>
<template #vi>

Nguyên tắc và cách áp dụng Analysis Pattern có thể giải thích rõ hơn qua ví dụ thực tế hơn là qua mô tả trừu tượng. Trong chương này, tôi sẽ đưa ra hai ví dụ về các lập trình viên tận dụng một mẫu nhỏ mang tính đại diện từ các mô hình trong chương "Inventory and Accounting" của Fowler 1997. Các Analysis Pattern sẽ được tóm tắt vừa đủ để hỗ trợ các ví dụ. Rõ ràng đây không phải là nỗ lực lập danh mục các pattern loại này, hay thậm chí giải thích đầy đủ các pattern mẫu. Mục đích là minh họa cách tích hợp chúng vào quá trình thiết kế hướng domain.

</template>
</Parallel>

<BiHeading anchor="chapter-11-applying-analysis-patterns-s1" en="Example" vi="Ví dụ" />

<BiHeading anchor="chapter-11-applying-analysis-patterns-s2" en="Earning Interest with Accounts" vi="Tính lãi với Account" />

<Parallel>
<template #en>

Chapter 10 showed various possible ways that a developer might search for a deeper model for a particular specialty accounting application. Here is yet another scenario. This time, the developers will mine Fowler's Analysis Patterns book for useful ideas.

</template>
<template #vi>

Chương 10 đã trình bày nhiều cách khác nhau mà một lập trình viên có thể tìm kiếm mô hình sâu hơn cho một ứng dụng kế toán chuyên biệt. Đây là một kịch bản khác. Lần này, các lập trình viên sẽ khai thác cuốn sách Analysis Patterns của Fowler để tìm những ý tưởng hữu ích.

</template>
</Parallel>

<Parallel>
<template #en>

To review, an application for tracking loans and other interestbearing assets calculates the interest and fees generated and tracks payments from the borrower. A nightly batch process takes those figures and passes them to the legacy accounting system, indicating the specific ledger each amount should be posted to. The design works, but it is awkward to use, tricky to change, and does not communicate well.

</template>
<template #vi>

Để ôn lại: một ứng dụng theo dõi các khoản vay và các tài sản sinh lãi khác tính toán lãi và phí phát sinh, đồng thời theo dõi các khoản thanh toán từ người vay. Một tiến trình nightly batch lấy những con số đó và chuyển chúng sang hệ thống kế toán cũ, chỉ định sổ cái cụ thể mà mỗi khoản tiền cần được ghi sổ vào. Thiết kế hoạt động được, nhưng rất khó dùng, khó thay đổi, và không truyền đạt ý nghĩa tốt.

</template>
</Parallel>

<Parallel>
<template #en>

Payment History Figure 11.1 The initial class diagram

</template>
<template #vi>

Lịch sử thanh toán — Hình 11.1 Sơ đồ lớp ban đầu

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch11/misc-055.png" alt="illustration" />

<Parallel>
<template #en>

The developer decides to read Chapter 6 in Analysis Patterns, "Inventory and Accounting." Here is a summary of the part she found most relevant.

</template>
<template #vi>

Lập trình viên quyết định đọc Chương 6 trong Analysis Patterns, "Inventory and Accounting." Sau đây là tóm tắt phần bà thấy liên quan nhất.

</template>
</Parallel>

