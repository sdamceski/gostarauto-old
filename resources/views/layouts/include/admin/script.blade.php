<script src="{{asset('app-assets/vendors/js/vendors.min.js')}}"></script>
<script src="{{asset('app-assets/js/core/app-menu.js')}}"></script>
<script src="{{asset('app-assets/js/core/app.js')}}"></script>
{{-- <script src="{{asset('app-assets/js/scripts/forms/form-tooltip-valid.js')}}"></script> --}}
<script src="{{ asset('plugins/sweet-alert2/sweetalert2.min.js') }}"></script>
<script src="https://cdn.datatables.net/1.13.7/js/jquery.dataTables.min.js"></script>
<script src="https://cdn.datatables.net/1.13.7/js/dataTables.bootstrap5.min.js"></script>

 <script src="{{asset('app-assets/vendors/js/forms/select/select2.full.min.js')}}"></script>
 <script src="{{asset('app-assets/js/scripts/forms/form-select2.js')}}"></script>

 <script>
    @if (session('message'))
        toastr.success("{{ session('message') }}");
    @elseif (session('error'))
        toastr.error("{{ session('error') }}");
    @endif

    $(document).ready(function() {
        if (window.parent == window.self) {
            $('.contain-class').addClass('container')
            $('.main_nav').removeClass('d-none');
        } else {
            $('.contain-class').removeClass('container')
            $('.main_nav').addClass('d-none');
        }
    })
</script>

<script>
    function dispMessage(isError, message, timeout = 10000) {
        try {
            if (isError) {
                toastr.error(message, {
                    timeOut: timeout
                });
            } else {
                toastr.success(message, {
                    timeOut: timeout
                });
            }

        } catch (error) {
            alert(message);
        }
    }

    $(document).on('click', '.close', function() {
        $(this).closest('.modal').modal('hide');
    })

    function deleteMsg(url, target) {
        swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'No, cancel!',
            reverseButtons: true
        }).then(function(result) {
            if (result.value) {
                location.href = url;
            }
        })
    }
</script>
