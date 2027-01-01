---
title: "Combining Large-Scale Structures and BOUNDED CONTEXTS"
description: "Kết hợp cấu trúc quy mô lớn với Bounded Context"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 17: Ghép chiến lược thành một tổng thể</span><span class=\"nav-en\">Chapter 17: Bringing the Strategy Together</span></span>"
  link: "/ch17/chapter-intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kết hợp cấu trúc quy mô lớn với chưng cất</span><span class=\"nav-en\">Combining Large-Scale Structures and Distillation</span></span>"
  link: "/ch17/combining-large-scale-structures-and-distillation"
---

<BiHeading anchor="combining-large-scale-structures-and-bounded-contexts" en="Combining Large-Scale Structures and BOUNDED CONTEXTS" vi="Kết hợp cấu trúc quy mô lớn với Bounded Context" />

<Parallel>
<template #en>

<FigRef figs="17.1">Figure 17.1</FigRef>

</template>
<template #vi>

<FigRef figs="17.1">Hình 17.1</FigRef>

</template>
</Parallel>

<figure id="fig-17-1" data-figs="17.1">
  <img src="/figs/ch17/fig-17-1.png" alt="Fig. 17.1" />
  <figcaption><strong>Fig. 17.1</strong> <br><strong>Hình 17.1</strong> </figcaption>
</figure>

<Parallel>
<template #en>

<FigRef figs="17.2">Figure 17.2</FigRef> Structuring a model within a single BOUNDED CONTEXT

</template>
<template #vi>

<FigRef figs="17.2">Hình 17.2</FigRef> Cấu trúc hóa một mô hình trong một bounded context duy nhất

</template>
</Parallel>

<Parallel>
<template #en>

The three basic principles of strategic design (context, distillation, and large-scale structure) are not substitutes for each other; they are complementary and interact in many ways. For example, a largescale structure can exist within one BOUNDED CONTEXT, or it can cut across many of them and organize the CONTEXT MAP.

</template>
<template #vi>

Ba nguyên tắc cơ bản của thiết kế chiến lược (context, *chưng cất*, và *cấu trúc quy mô lớn*) không phải là các lựa chọn thay thế cho nhau; chúng bổ sung cho nhau và tương tác theo nhiều cách. Ví dụ, một *cấu trúc quy mô lớn* có thể tồn tại trong một bounded context duy nhất, hoặc nó có thể trải dài qua nhiều bounded context và tổ chức toàn bộ Context Map.

</template>
</Parallel>

<Parallel>
<template #en>

The previous examples of RESPONSIBILITY LAYERS were confined to one BOUNDED CONTEXT. This is the easiest way to explain the idea, and it's a common use of the pattern. In such a simple scenario, the meanings of layer names are restricted to that CONTEXT, as are the names of model elements or subsystem interfaces that exist within that CONTEXT.

</template>
<template #vi>

Các ví dụ trước về RESPONSIBILITY LAYERS đều gói gọn trong một bounded context. Đây là cách dễ nhất để giải thích ý tưởng, và cũng là cách sử dụng phổ biến của pattern này. Trong tình huống đơn giản như vậy, ý nghĩa của các tên tầng bị giới hạn trong bounded context đó, cũng như tên của các phần tử mô hình hay giao diện hệ thống con tồn tại trong bounded context đó.

</template>
</Parallel>

<figure id="fig-17-2" data-figs="17.2">
  <img src="/figs/ch17/fig-17-2.png" alt="Fig. 17.2" />
  <figcaption><strong>Fig. 17.2</strong> Structuring a model within a single BOUNDED CONTEXT<br><strong>Hình 17.2</strong> Sắp xếp một model trong một BOUNDED CONTEXT duy nhất</figcaption>
</figure>

<Parallel>
<template #en>

Such a local structure can be useful in a very complicated but unified model, raising the complexity ceiling on how much can be maintained in a single BOUNDED CONTEXT.

</template>
<template #vi>

Một *cấu trúc quy mô lớn* cục bộ như vậy có thể hữu ích trong một mô hình rất phức tạp nhưng thống nhất, nâng cao ngưỡng độ phức tạp mà một bounded context duy nhất có thể quản lý.

</template>
</Parallel>

<Parallel>
<template #en>

But on many projects, the greater challenge is to understand how disparate parts fit together. They may be partitioned into separate CONTEXTS, but what part does each play in the whole integrated system and how do the parts relate to each other? Then the large-scale structure can be used to organize the CONTEXT MAP. In this case, the terminology of the structure applies to the whole project (or at least some clearly bounded part of it).

</template>
<template #vi>

Nhưng trên nhiều dự án, thách thức lớn hơn lại là hiểu cách các phần rời rạc khớp với nhau. Chúng có thể được phân vùng thành các bounded context riêng biệt, nhưng mỗi phần đóng vai trò gì trong toàn bộ hệ thống tích hợp và các phần quan hệ với nhau như thế nào? Khi đó, *cấu trúc quy mô lớn* có thể được dùng để tổ chức Context Map. Trong trường hợp này, thuật ngữ của cấu trúc áp dụng cho toàn bộ dự án (hoặc ít nhất là một phần được giới hạn rõ ràng của dự án).

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="17.3">Figure 17.3</FigRef> Structure imposed on the relationships of components of distinct BOUNDED CONTEXTS

</template>
<template #vi>

<FigRef figs="17.3">Hình 17.3</FigRef> Cấu trúc áp đặt lên các mối quan hệ giữa các thành phần của các bounded context khác nhau

</template>
</Parallel>

<figure id="fig-17-3" data-figs="17.3">
  <img src="/figs/ch17/fig-17-3.png" alt="Fig. 17.3" />
  <figcaption><strong>Fig. 17.3</strong> Structure imposed on the relationships of components of distinct BOUNDED CONTEXTS<br><strong>Hình 17.3</strong> Cấu trúc áp lên quan hệ giữa các component của những BOUNDED CONTEXT khác nhau</figcaption>
</figure>

<Parallel>
<template #en>

Suppose you want to adopt RESPONSIBILITY LAYERS, but you have a legacy system whose organization is inconsistent with your desired large-scale structure. Do you have to give up your LAYERS? No, but you have to acknowledge the actual place the legacy has within the structure. In fact, it may help to characterize the legacy. The SERVICES the legacy provides may in fact be confined to only a few LAYERS. To be able to say that the legacy system fits within particular RESPONSIBILITY LAYERS concisely describes a key aspect of its scope and role.

</template>
<template #vi>

Giả sử bạn muốn áp dụng RESPONSIBILITY LAYERS, nhưng bạn có một hệ thống legacy mà tổ chức của nó không nhất quán với *cấu trúc quy mô lớn* bạn mong muốn. Bạn có phải từ bỏ các LAYERS không? Không, nhưng bạn phải thừa nhận vị trí thực sự của hệ thống legacy trong cấu trúc đó. Thực ra, điều này có thể giúp đặc tả hệ thống legacy. Các SERVICE mà hệ thống legacy cung cấp có thể thực sự chỉ nằm gọn trong vài LAYERS. Khả năng nói rằng hệ thống legacy phù hợp với các RESPONSIBILITY LAYERS cụ thể sẽ mô tả ngắn gọn một khía cạnh then chốt về phạm vi và vai trò của nó.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="17.4">Figure 17.4</FigRef> A structure that allows some components to span layers

</template>
<template #vi>

<FigRef figs="17.4">Hình 17.4</FigRef> Một cấu trúc cho phép một số thành phần trải dài qua nhiều tầng

</template>
</Parallel>

<figure id="fig-17-4" data-figs="17.4">
  <img src="/figs/ch17/fig-17-4.png" alt="Fig. 17.4" />
  <figcaption><strong>Fig. 17.4</strong> A structure that allows some components to span layers<br><strong>Hình 17.4</strong> Một cấu trúc cho phép một số component xuyên tầng</figcaption>
</figure>

<Parallel>
<template #en>

If the legacy subsystem's capabilities are being accessed through a FACADE, you may be able to design each SERVICE offered by the FACADE to fit within one layer.

</template>
<template #vi>

Nếu các tính năng của hệ thống con legacy được truy cập thông qua một FACADE, bạn có thể thiết kế từng SERVICE mà FACADE cung cấp để nằm gọn trong một tầng duy nhất.

</template>
</Parallel>

<Parallel>
<template #en>

The interior of the Shipping Coordination application, being a legacy in this example, is presented as an undifferentiated mass. But a team on a project with a well-established large-scale structure spanning the CONTEXT MAP could choose, within their CONTEXT, to order their model by the same familiar LAYERS.

</template>
<template #vi>

Nội bộ của ứng dụng Shipping Coordination, vốn là một hệ thống legacy trong ví dụ này, được trình bày như một khối không phân biệt. Nhưng một nhóm trong dự án có *cấu trúc quy mô lớn* được thiết lập tốt trải dài qua Context Map có thể chọn, trong bounded context của họ, sắp xếp mô hình theo các LAYERS quen thuộc tương tự.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="17.5">Figure 17.5</FigRef> The same structure applied within a CONTEXT and across the CONTEXT

</template>
<template #vi>

<FigRef figs="17.5">Hình 17.5</FigRef> Cùng một cấu trúc được áp dụng bên trong một bounded context và xuyên suốt Context Map

</template>
</Parallel>

<Parallel>
<template #en>

MAP as a whole Of course, because each BOUNDED CONTEXT is its own name space, one structure could be used to organize the model within one CONTEXT, while another was used in a neighboring CONTEXT, and still another organized the CONTEXT MAP. However, going too far down that path can erode the value of the large-scale structure as a unifying set of concepts for the project.

</template>
<template #vi>

toàn bộ Context Map. Tất nhiên, vì mỗi bounded context là không gian tên riêng của nó, có thể dùng một cấu trúc để tổ chức mô hình trong một bounded context, trong khi dùng cấu trúc khác ở bounded context lân cận, và lại dùng cấu trúc khác nữa để tổ chức Context Map. Tuy nhiên, đi quá xa theo hướng đó có thể làm xói mòn giá trị của *cấu trúc quy mô lớn* với tư cách là một tập hợp khái niệm thống nhất cho dự án.

</template>
</Parallel>

<figure id="fig-17-5" data-figs="17.5">
  <img src="/figs/ch17/fig-17-5.png" alt="Fig. 17.5" />
  <figcaption><strong>Fig. 17.5</strong> The same structure applied within a CONTEXT and across the CONTEXT<br><strong>Hình 17.5</strong> Cùng một cấu trúc áp trong một CONTEXT và xuyên qua CONTEXT</figcaption>
</figure>

