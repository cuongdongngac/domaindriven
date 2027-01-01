---
title: "Choosing Refactoring Targets"
description: "Chọn mục tiêu tái cấu trúc"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mô hình sâu là kết quả của chưng cất</span><span class=\"nav-en\">Deep Models Distill</span></span>"
  link: "/ch15/deep-models-distill"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 16: Cấu trúc quy mô lớn</span><span class=\"nav-en\">Chapter 16: Large-Scale Structure</span></span>"
  link: "/ch16/chapter-intro"
---

<BiHeading anchor="choosing-refactoring-targets" en="Choosing Refactoring Targets" vi="Chọn mục tiêu tái cấu trúc" />

<Parallel>
<template #en>

When you encounter a large system that is poorly factored, where do you start? In the XP community, the answer tends to be either one of these:

</template>
<template #vi>

Khi bạn chạm vào một hệ thống lớn được phân rã kém, bắt đầu từ đâu? Trong cộng đồng XP, câu trả lời thường rơi vào một trong hai:

</template>
</Parallel>

<Parallel>
<template #en>

1. Just start anywhere, because it all has to be refactored.
2. Start wherever it is hurting. I'll refactor what I need to in order to get my specific task done.

</template>
<template #vi>

1. Cứ bắt đầu ở bất cứ đâu, vì tất cả rồi cũng phải tái cấu trúc.
2. Bắt đầu ở chỗ nào đang đau. Tôi sẽ tái cấu trúc vừa đủ cái tôi cần để xong việc cụ thể của mình.

</template>
</Parallel>

<Parallel>
<template #en>

I don't hold with either of these. The first is impractical except in a few projects staffed entirely with top programmers. The second tends to pick around the edges, treating symptoms and ignoring root causes, shying away from the worst tangles. Eventually the code becomes harder and harder to refactor.

</template>
<template #vi>

Tôi không tán thành cái nào. Cách thứ nhất phi thực tế, trừ ở vài dự án toàn sao cấp nhất. Cách thứ hai có khuynh hướng gỡ rìa, chữa triệu chứng mà bỏ nguyên nhân gốc, né các chỗ rối nhất. Cuối cùng code càng ngày càng khó tái cấu trúc.

</template>
</Parallel>

<Parallel>
<template #en>

So, if you can't do it all, and you can't be pain-driven, what do you do?

</template>
<template #vi>

Vậy nếu không làm hết được, mà cũng không theo chiều đau, thì làm gì?

</template>
</Parallel>

<Parallel>
<template #en>

1. In a pain-driven refactoring, you look to see if the root involves the CORE DOMAIN or the relationship of the CORE to a supporting element. If it does, you bite the bullet and fix that first.
2. When you have the luxury of refactoring freely, you focus first on better factoring of the CORE DOMAIN, on improving the segregation of the CORE, and on purifying supporting subdomains to be GENERIC.

</template>
<template #vi>

1. Trong một lần tái cấu trúc theo chiều đau, hãy xem liệu gốc rễ có dính tới CORE DOMAIN hay quan hệ giữa CORE với một phần tử hỗ trợ. Nếu có, hãy nghiến răng mà sửa cái đó trước.
2. Khi có vinh dự được tái cấu trúc tự do, hãy tập trung trước vào phân rã CORE DOMAIN tốt hơn, vào cải thiện sự tách riêng của CORE, và vào tinh sạch các subdomain hỗ trợ thành GENERIC.

</template>
</Parallel>

<Parallel>
<template #en>

This is how to get the most bang for your refactoring buck.

</template>
<template #vi>

Đó là cách bỏ một đồng tái cấu trúc mà thu được nhiều nhất.

</template>
</Parallel>



