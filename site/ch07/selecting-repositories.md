---
title: "Selecting REPOSITORIES"
description: "Lựa chọn Repository"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Ranh giới Aggregate</span><span class=\"nav-en\">AGGREGATE Boundaries</span></span>"
  link: "/ch07/aggregate-boundaries"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đi qua từng kịch bản mẫu</span><span class=\"nav-en\">Walking Through Scenarios</span></span>"
  link: "/ch07/walking-through-scenarios"
---

<BiHeading anchor="selecting-repositories" en="Selecting REPOSITORIES" vi="Lựa chọn Repository" />

<Parallel>
<template #en>

There are five ENTITIES in the design that are roots of AGGREGATES, so we can limit our consideration to these, since none of the other objects is allowed to have REPOSITORIES.

</template>
<template #vi>

Trong thiết kế có năm entity là root của các AGGREGATE, vì vậy chúng ta có thể giới hạn xem xét vào những đối tượng này, vì không đối tượng nào khác được phép có REPOSITORY.

</template>
</Parallel>

<Parallel>
<template #en>

To decide which of these candidates should actually have a REPOSITORY, we must go back to the application requirements. In order to take a booking through the Booking Application, the user needs to select the Customer(s) playing the various roles (shipper, receiver, and so on). So we need a Customer Repository. We also need to find a Location to specify as the destination for the Cargo, so we create a Location Repository.

</template>
<template #vi>

Để quyết định ứng viên nào trong số này thực sự cần có REPOSITORY, chúng ta phải quay lại yêu cầu ứng dụng. Để thực hiện một lần đặt chỗ qua Booking Application, người dùng cần chọn Customer đóng các vai trò khác nhau (người gửi, người nhận, v.v.). Vì vậy chúng ta cần một Customer Repository. Chúng ta cũng cần tìm một Location để chỉ định làm điểm đến cho Cargo, vì vậy tạo thêm một Location Repository.

</template>
</Parallel>

<Parallel>
<template #en>

The Activity Logging Application needs to allow the user to look up the Carrier Movement that a Cargo is being loaded onto, so we need a Carrier Movement Repository. This user must also tell the system which Cargo has been loaded, so we need a Cargo Repository.

</template>
<template #vi>

Incident Logging Application cần cho phép người dùng tra cứu Carrier Movement mà Cargo đang được xếp lên, vì vậy chúng ta cần một Carrier Movement Repository. Người dùng cũng phải cho hệ thống biết Cargo nào đã được xếp, vì vậy chúng ta cần một Cargo Repository.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch07/misc-026.png" alt="illustration" />

<Parallel>
<template #en>

For now there is no Handling Event Repository, because we decided to implement the association with Delivery History as a collection in the first iteration, and we have no application requirement to find out what has been loaded onto a Carrier Movement. Either of these reasons could change; if they did, then we would add a REPOSITORY.

</template>
<template #vi>

Hiện tại chưa có Handling Event Repository, vì chúng ta đã quyết định cài đặt quan hệ với Delivery History dưới dạng một collection trong vòng lặp đầu tiên, và chưa có yêu cầu ứng dụng nào cần tìm hiểu những gì đã được xếp lên một Carrier Movement. Bất kỳ lý do nào trong số này đều có thể thay đổi; nếu vậy thì chúng ta sẽ thêm REPOSITORY.

</template>
</Parallel>
