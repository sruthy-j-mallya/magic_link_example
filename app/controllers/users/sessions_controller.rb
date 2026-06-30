# frozen_string_literal: true

class Users::SessionsController < Devise::Passwordless::SessionsController
  skip_before_action :authenticate_user!, only: %i[new create magic_link_sent]

  def new
    render inertia: {}
  end

  def create
    user = User.find_or_initialize_by(email: params[:user][:email])
    if user.new_record?
      user.save
      user.send_magic_link
      flash[:notice] = "We've sent you a magic link to complete your registration. Please check your email."
      redirect_to after_magic_link_sent_path_for(user)
    else
      super
    end
  end

  def magic_link_sent
    return redirect_to root_path if user_signed_in?

    render inertia: { email: params[:email] }
  end

  protected

  def after_magic_link_sent_path_for(resource_or_scope)
    magic_link_sent_path(email: resource_or_scope.email)
  end

  def after_sign_out_path_for(resource_or_scope)
    new_user_session_path
  end
end
